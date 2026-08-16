import { validityLabelsFor } from "@isplay/analysis";
import {
  InvestigationBundleSchema,
  type InvestigationBundle,
  type InvestigationGap,
  type InvestigationReplay,
  type InvestigationState,
  type Replay
} from "@isplay/core";
import type { IsplayStore } from "@isplay/postgres";
import { getReplayEffects } from "./experiments.js";

export async function getInvestigationBundle(store: IsplayStore, runId: string, replayId?: string): Promise<InvestigationBundle> {
  const [run, catalog, context, checkpoints, events] = await Promise.all([
    store.getRun(runId),
    store.getRunCatalog(runId),
    store.getRunContextInventory(runId),
    store.listCheckpoints(runId),
    store.getEvents(runId)
  ]);
  if (!run) throw new Error(`Run not found: ${runId}`);

  const replayEvidence = replayId ? await loadReplayEvidence(store, run.id, run.projectId, replayId) : undefined;
  const { state, missingEvidence } = readiness(events.length, context.items.some((item) => item.visibility === "model_visible"), checkpoints.length, replayEvidence?.replay);

  return InvestigationBundleSchema.parse({
    schemaVersion: "1",
    run,
    catalog,
    context,
    checkpoints,
    events,
    replayEvidence,
    state,
    missingEvidence,
    nextActions: nextActions(state, run.id, replayEvidence)
  });
}

async function loadReplayEvidence(store: IsplayStore, runId: string, projectId: string, replayId: string): Promise<InvestigationReplay> {
  const replay = await store.getReplay(replayId);
  if (!replay) throw new Error(`Replay not found: ${replayId}`);
  if (replay.baseRunId !== runId || replay.projectId !== projectId) throw new Error(`Replay ${replayId} does not belong to run ${runId}`);
  const [requirements, diffs, metrics, effects] = await Promise.all([
    store.listFixtureRequirements(replayId),
    store.listDiffs(replayId),
    store.listMetrics(replayId),
    getReplayEffects(store, replayId)
  ]);
  return { replay, requirements, diffs, metrics, effects, validityLabels: validityLabelsFor(diffs, metrics) };
}

function readiness(eventCount: number, hasModelContext: boolean, checkpointCount: number, replay?: Replay): { state: InvestigationState; missingEvidence: InvestigationGap[] } {
  const gaps: InvestigationGap[] = [];
  if (!eventCount) gaps.push({ code: "no_events", message: "The run has no captured timeline events." });
  if (!hasModelContext) gaps.push({ code: "no_model_context", message: "The run has no model-visible prompt, tool, retrieval, memory, or result context." });
  if (gaps.length) return { state: "needs_capture", missingEvidence: gaps };
  if (!checkpointCount) return { state: "needs_checkpoint", missingEvidence: [{ code: "no_checkpoint", message: "No checkpoint exists before the decision, so a controlled branch cannot be created." }] };
  if (!replay) return { state: "ready_to_test", missingEvidence: [] };
  if (replay.status === "paused") return { state: "needs_fixture", missingEvidence: [{ code: "fixture_required", message: "Replay is paused until its open tool fixture requirement is resolved." }] };
  if (replay.status === "error") return { state: "replay_failed", missingEvidence: [{ code: "replay_failed", message: replay.error ?? "Replay failed." }] };
  if (replay.status === "queued" || replay.status === "running") return { state: "replay_in_progress", missingEvidence: [{ code: "replay_in_progress", message: `Replay is ${replay.status}.` }] };
  return { state: "ready_to_report", missingEvidence: [] };
}

function nextActions(state: InvestigationState, runId: string, replayEvidence?: InvestigationReplay): string[] {
  if (state === "needs_capture") return ["Capture a new run with model input, tool context, and timeline events before explaining the decision."];
  if (state === "needs_checkpoint") return ["Capture a checkpoint immediately before the decision, then investigate the new run."];
  if (state === "ready_to_test") return [`Create one hypothesis batch for run ${runId}; use recorded-only model replay and pause-for-fixture tool replay.`];
  if (state === "needs_fixture") return [`Inspect replayEvidence.requirements, add one provenance-labeled fixture, then run: isplay replay resume ${replayEvidence?.replay.id}`];
  if (state === "replay_in_progress") return [`Wait for replay ${replayEvidence?.replay.id} to finish, then rerun this investigation command.`];
  if (state === "replay_failed") return [`Inspect replayEvidence.replay.error for replay ${replayEvidence?.replay.id}; do not draw a cause conclusion from this replay.`];
  return ["Write the RCA from observed baseline evidence and replayEvidence; include validity labels, fixture provenance, and residual uncertainty."];
}
