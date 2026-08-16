# Platform Map

## Core Objects

- `run`: one captured agent execution.
- `event`: ordered timeline item from that run.
- `context_inventory`: prompt, tool, retrieval, memory, model-setting, and state evidence that entered the decision path.
- `checkpoint`: a restart point before a decision.
- `replay`: a recorded trace with one controlled intervention.
- `fixture_requirement`: a missing tool output that pauses a divergent replay.
- `diff`: the change between the base and replay traces.
- `effect`: a ranked, validity-labeled replay finding.
- `investigation_bundle`: the read-only run, context, timeline, checkpoints, optional replay evidence, workflow state, gaps, and next action.

Branches, interventions, experiments, attempts, and evidence graphs support this workflow. Treat them as implementation detail until the core loop needs them.

## Safe Defaults

- Model: `recorded-only`
- Tool: `pause-for-fixture`
- Drift: `continue_to_terminal`
- Repetitions: `3`
- First-pass hypotheses: at most `3`
- First-pass interventions: one `message_patch`, `tool_args_patch`/`tool_result_substitution`, or `state_patch` per arm

## Primary CLI

```bash
isplay runs list --project <projectId>
isplay investigate <runId>
isplay experiments run experiment.json
isplay requirements list <experimentId>
isplay fixtures add <replayId> --project <projectId> --tool <name> --file output.json
isplay replay resume <replayId>
isplay investigate <runId> --replay <replayId>
```

Use lower-level `discover`, `runs context`, `replay diff`, `replay metrics`, and `effects` commands only when the bundle does not contain enough detail.

## Primary API

- `GET /v1/runs/:id/investigation?replayId=...`
- `POST /v1/hypothesis-batches`
- `GET /v1/experiments/:id/requirements`
- `POST /v1/replays/:id/tool-fixtures`
- `POST /v1/replays/:id/resume`

## Validity Labels

- `confirmed_by_replay`: comparable replay evidence without a major caveat.
- `sensitive_to_fixture`: the finding depends on injected tool output.
- `model_nondeterministic`: repeated trials differed under the same policy.
- `diverged_but_comparable`: traces diverged but still support comparison.
- `non_comparable`: drift broke meaningful comparison.
- `unsupported`: replay evidence is incomplete.

Always carry the labels into the conclusion.
