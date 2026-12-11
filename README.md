# Conversations with Alan Turing

An interactive conversational experience with Alan Turing, set at Manchester University in 1950. Users talk to Turing through choices that change his trust, unlock topics, and lead to different endings.

Built with **React** (frontend) and **Express** (backend). The conversation is driven by **structured JSON data and our own application logic**; no LLM is used for the core conversation.

> Software Engineering coursework, Bournemouth University, 2026–27.

## Team
| Member | Role |
|---|---|
| _(name)_ | Backend / API & Security |
| _(name)_ | Conversation Engine & Data |
| _(name)_ | UI Design & Frontend |
| _(name)_ | Content, UX & Accessibility |

## Project structure
```
/client   React app (Vite)
/server   Express API + conversation engine + JSON data
/docs     Requirements, architecture, API contract, decisions, meeting notes, dev log
/experiments  Spikes: small tests of ideas (not part of the final app)
```

## Getting started
_(Setup instructions are added as the client and server are scaffolded.)_

## Documentation
- [Coding conventions (from our lectures/labs)](docs/coding-conventions.md)
- [Requirements](docs/requirements.md)
- [Architecture](docs/architecture.md)
- [API contract](docs/api-contract.md)
- [Conversation data format](docs/conversation-data-format.md)
- [Design decisions](docs/decisions.md)
- [Backlog](docs/backlog.md)
- [Development log](docs/dev-log.md)

## How we work
1. Every task is a GitHub issue, assigned and labelled.
2. Create a branch per issue: `feature/<issue#>-short-name`, `fix/...`, `docs/...`.
3. Open a PR using the template; at least one teammate reviews before merging.
4. `main` is protected. CI must pass.

## AI use
AI tools were used to help with planning and code; see the report's AI acknowledgement section. The core conversational logic is the team's own implementation.
