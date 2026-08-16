# Hypothesis Playbook

Use at most three first-pass hypotheses. Prefer the smallest change nearest the decision.

## Required Shape

```text
Observed: <evidence ref> entered the decision path at <point>.
Test: change only <target> with <intervention>.
Expected: <metric or trace behavior> changes in <direction>.
Valid only if: <comparability, trial, and fixture gates>.
```

Every hypothesis needs a target ID or path, its captured hash when available, one intervention, one expected effect, and an explicit validity gate.

## Default Targets

1. `message_patch`: change one instruction or message field.
2. `tool_args_patch` or `tool_result_substitution`: change one tool input or result.
3. `state_patch`: change one checkpoint state field.

Use retrieval, tool-schema, model-config, or policy interventions only when the baseline directly points there.

## Ranking

Prefer hypotheses with:

1. proximity to the decision or first divergence;
2. one direct downstream path;
3. low fixture burden;
4. an actionable outcome;
5. low side-effect risk.

## Validity Gates

- Use three repetitions for a supported comparative claim.
- Keep side-effecting tools blocked or fixture-backed.
- If tool output is the suspected cause, test at least two credible fixture values before treating the effect as robust.
- If traces become non-comparable, narrow the change or move to a later pre-decision checkpoint.
- If trials disagree, label nondeterminism and repeat; do not average away the disagreement.

## Reject These First Tests

- “The model was confused.”
- A full prompt rewrite.
- Several changed variables in one arm.
- A checkpoint after the suspected cause.
- An outcome-only diff with no trace-level evidence.
