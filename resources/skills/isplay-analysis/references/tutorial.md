# End-to-End Investigation

## 1. Open The Case

```bash
isplay investigate <runId> > investigation.json
```

Read `state`, `missingEvidence`, and `nextActions` first. Continue only from `ready_to_test`. This prevents an analysis from being built on a run with no model-visible context or no usable checkpoint.

## 2. Write The Observed Baseline

From `context` and `events`, record only:

- the user/task input;
- system or developer constraints;
- model/provider/settings;
- available tool schemas;
- proposed and executed tool calls, arguments, outputs, and errors;
- relevant retrieval, memory, and checkpoint state;
- the final response or action.

Keep IDs and hashes beside the facts. Mark possible explanations as hypotheses.

## 3. Test A Small Set

Choose the earliest checkpoint before the decision. Create one to three arms, each changing one evidence item. State the expected effect before running. Use the JSON in `recipes.md` and keep the safe policy unchanged.

```bash
isplay experiments run experiment.json > experiment-result.json
```

## 4. Resolve A Pause

If the experiment pauses, inspect its requirements. A tool fixture must have known provenance. Use a recorded output when available. Use an analyst fixture only when the user or domain source provides the value. Never invent a result and present it as observed.

```bash
isplay requirements list <experimentId>
isplay fixtures add <replayId> --project <projectId> --tool <toolName> --file fixture-output.json
isplay replay resume <replayId>
```

## 5. Re-open With Replay Evidence

```bash
isplay investigate <runId> --replay <replayId> > replay-investigation.json
```

Continue only from `ready_to_report`. Read requirements, diffs, metrics, effects, and validity labels together. A result that changed only under a fixture is conditional on that fixture.

## 6. Report

Use `report-template.md`. Separate “observed” from “under replay.” If evidence is low-N, fixture-sensitive, nondeterministic, or non-comparable, say so in the executive finding rather than hiding it in a footnote.
