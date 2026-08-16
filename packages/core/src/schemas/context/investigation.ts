import { z } from "zod";
import { CatalogSchema, ContextInventorySchema } from "./inventory.js";
import { EffectCandidateSchema } from "../experiments/effects.js";
import { CheckpointSchema } from "../runtime/model-tool.js";
import { EventSchema, RunSchema } from "../runtime/records.js";
import { DiffSchema, FixtureRequirementSchema, MetricSchema, ReplaySchema, ValidityLabelSchema } from "../runtime/replay.js";

export const InvestigationStateSchema = z.enum([
  "needs_capture",
  "needs_checkpoint",
  "ready_to_test",
  "replay_in_progress",
  "needs_fixture",
  "replay_failed",
  "ready_to_report"
]);
export type InvestigationState = z.infer<typeof InvestigationStateSchema>;

export const InvestigationGapSchema = z.object({
  code: z.enum(["no_events", "no_model_context", "no_checkpoint", "replay_in_progress", "fixture_required", "replay_failed"]),
  message: z.string()
});
export type InvestigationGap = z.infer<typeof InvestigationGapSchema>;

export const InvestigationReplaySchema = z.object({
  replay: ReplaySchema,
  requirements: z.array(FixtureRequirementSchema),
  diffs: z.array(DiffSchema),
  metrics: z.array(MetricSchema),
  effects: z.array(EffectCandidateSchema),
  validityLabels: z.array(ValidityLabelSchema)
});
export type InvestigationReplay = z.infer<typeof InvestigationReplaySchema>;

export const InvestigationBundleSchema = z.object({
  schemaVersion: z.literal("1"),
  run: RunSchema,
  catalog: CatalogSchema,
  context: ContextInventorySchema,
  checkpoints: z.array(CheckpointSchema),
  events: z.array(EventSchema),
  replayEvidence: InvestigationReplaySchema.optional(),
  state: InvestigationStateSchema,
  missingEvidence: z.array(InvestigationGapSchema),
  nextActions: z.array(z.string())
});
export type InvestigationBundle = z.infer<typeof InvestigationBundleSchema>;
