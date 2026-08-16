<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./resources/brand/isplay-logo.svg">
    <img src="./resources/brand/isplay-readme-logo.svg" alt="isplay" width="180">
  </picture>
</p>

<h3 align="center">Replay infrastructure for understanding agent decisions.</h3>

<p align="center">
  Capture what an agent saw and did, change one input, replay the trace, and see which explanation the evidence supports.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/isplay"><img alt="npm version" src="https://img.shields.io/npm/v/isplay?color=0f766e"></a>
  <a href="https://github.com/combined-ai/isplay/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/combined-ai/isplay/actions/workflows/ci.yml/badge.svg"></a>
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-0f766e"></a>
</p>

## The Core Workflow

1. Capture one agent run with model-visible context and a checkpoint before the decision.
2. Open one investigation bundle:

```bash
isplay investigate <runId>
```

3. Test one to three single-change hypotheses with recorded model replay and fixture-gated tools.
4. Re-open the bundle with replay evidence:

```bash
isplay investigate <runId> --replay <replayId>
```

The bundle returns the run, context inventory, checkpoints, timeline, optional replay evidence, missing evidence, and one explicit workflow state. If capture is incomplete or replay is paused, it tells the analyst to stop instead of inventing a cause.

## Agent-First Start

Install the bundled skill:

```bash
npx skills add combined-ai/isplay --skill isplay-analysis -a codex
```

Then ask:

```text
Use $isplay-analysis to investigate run <runId> and return an evidence-bounded RCA.
```

The skill limits the first pass to three narrow hypotheses, uses safe replay policies, follows fixture provenance, and carries validity labels into the conclusion.

## Local Start

```bash
npx isplay start
export ISPLAY_API_URL=http://127.0.0.1:7373
export ISPLAY_PROJECT_ID="$(npx isplay projects create --name 'Agent Lab' | jq -r .id)"
```

Choose one capture adapter in the [installation guide](https://isplay.dev/docs/install), capture a run, then use `isplay investigate`.

## What Ships

- `isplay`: local API, worker, and CLI.
- `@isplay/sdk` and adapters: capture for custom runtimes, AI SDK, Mastra, LangGraph, Codex, Claude Code, and OpenClaw.
- `@isplay/replay`: recorded/transform replay with fixture gates.
- `@isplay/analysis`: diffs, effects, validity labels, and bounded evidence.

The lower-level branch, replay, experiment, fixture, diff, and effect commands remain available for advanced use; the investigation bundle is the default analyst interface.

## Production Safety

The server binds to `127.0.0.1` by default. A non-loopback `ISPLAY_HOST` requires `ISPLAY_API_KEY`; clients send the key automatically. Configure redaction before capture, durable Postgres and artifact storage, backups, retention, and normal service monitoring before team or production use.

See the [docs](https://isplay.dev/docs) for capture adapters, experiments, and operations.

## License

MIT
