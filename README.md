# Field Deck

Field Deck is a local-first mission-control surface for supervising AI coding agents from a browser or phone.

It is intentionally different from a generic dark SaaS dashboard: the interface uses a field-notebook map, approval dock, worker station board, command composer, and terminal audit timeline.

![Field Deck desktop screenshot](docs/screenshots/desktop-field-deck.png)

## What It Is

- a polished UI prototype for supervising local AI coding workers
- a safety-first interaction model for approvals and run proof
- a React/Vite project that runs without cloud services
- a starting point for a real phone-to-worker command deck

## What It Is Not

- not a shell executor
- not a hosted SaaS
- not a replacement for repo permissions, sandboxes, or code review
- not connected to Codex, GitHub, or a worker process yet

## Why

AI coding agents are powerful, but remote supervision needs better boundaries:

- queue coding missions without losing context
- see which worker is active or offline
- approve or hold risky actions
- keep proof of what happened
- stay local-first until the operator explicitly decides otherwise

This repository ships a polished interactive demo of that control surface.

## Demo Workflow

- Select a mission on the map.
- Approve or hold the selected mission.
- Start a new mission from the command composer.
- Filter workers by status.
- Watch the run audit update as actions happen.

No cloud account, token, database, or external API is required for the demo.

## Mobile

The layout collapses into a phone-friendly command deck with the same mission map, approval dock, worker board, and audit timeline.

![Field Deck mobile screenshot](docs/screenshots/mobile-field-deck.png)

## Quick Start

```bash
npm install
npm run dev
```

For production checks:

```bash
npm run verify
```

`verify` runs lint, a public-safety scan, and the production build.

## Safety Model

Field Deck is designed around explicit boundaries:

- local-only by default
- risky actions need approval
- deploy-like actions can be blocked
- approvals are treated as one-time decisions
- audit proof stays visible to the operator

The current release is a browser demo. It does not execute shell commands, call Codex, upload files, or connect to GitHub on its own.

See [Architecture](docs/ARCHITECTURE.md) for the planned worker boundary.

## Roadmap

- connect to a local worker inbox
- add immutable action hashes
- export run audit evidence
- support phone-first approval screens
- add a small worker SDK for local agent queues

## Development

```bash
npm run lint
npm run build
```

## License

MIT
