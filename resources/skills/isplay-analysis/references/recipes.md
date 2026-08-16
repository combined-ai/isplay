# Exact Recipes

## Open An Investigation

```bash
export ISPLAY_API_URL=http://127.0.0.1:7373
export ISPLAY_PROJECT_ID=project_...
isplay investigate <runId>
```

With replay evidence:

```bash
isplay investigate <runId> --replay <replayId>
```

API:

```bash
curl "$ISPLAY_API_URL/v1/runs/<runId>/investigation?replayId=<replayId>"
```

If the server uses `ISPLAY_API_KEY`, add `-H "authorization: Bearer $ISPLAY_API_KEY"`.

## Run One Hypothesis Batch

```json
{
  "projectId": "project_...",
  "baseRunIds": ["run_..."],
  "checkpointSelector": { "kind": "first" },
  "hypotheses": [
    {
      "statement": "Changing this one tool argument should change the downstream tool trace.",
      "interventions": [
        {
          "kind": "tool_args_patch",
          "target": { "refId": "tool_...", "toolName": "risk-signals" },
          "expectedBaseHash": "captured-content-hash",
          "patch": { "toolName": "risk-signals", "args": { "claimId": "CLM_2002" } }
        }
      ],
      "expectedEffect": { "metric": "tool_argument_changed", "direction": "increase" }
    }
  ],
  "trialPlan": {
    "repetitions": 3,
    "concurrency": 1,
    "maxReplays": 3,
    "seedPolicy": "none",
    "stopRule": "none"
  },
  "policy": {
    "model": "recorded-only",
    "tool": "pause-for-fixture",
    "drift": "continue_to_terminal",
    "maxSteps": 100
  },
  "validityGates": [{ "kind": "minimum_trials", "value": 3 }]
}
```

```bash
isplay experiments run experiment.json
```

## Resolve One Fixture Requirement

```bash
isplay requirements list <experimentId>
isplay fixtures add <replayId> \
  --project <projectId> \
  --tool <toolName> \
  --args-hash <argsHash> \
  --file fixture-output.json \
  --provenance analyst_fixture
isplay replay resume <replayId>
```

Use `recorded` provenance for imported recorded output. Use `analyst_fixture` only for a human- or source-supplied deterministic value. Do not use `ai_fixture`, `simulator`, or live policies unless the investigation explicitly requires and labels them.
