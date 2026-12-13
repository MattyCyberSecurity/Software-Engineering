# Conversations with Alan Turing

An interactive conversational experience with Alan Turing, set at Manchester University in 1950. Users talk to Turing through choices that change his trust, unlock topics, and lead to different endings.

Built with **React** (frontend) and **Express** (backend). The conversation is driven by **structured JSON data and our own application logic**; no LLM is used for the core conversation.

> Software Engineering coursework, Bournemouth University, 2026–27.

## Team
| Member | Role |
|---|---|
| _Thomas Wright_ | Backend / API & Security |
| _Matthew Adams_ | Frontend Integration, testing and project management|
| _Jake Austen_ | UI Design & Frontend |
| _Mason Hood_ | Turing-Chat Prototype and Avatar Idea |

## Project structure
```
/client   React app (Vite), adapted from Jake's original in /frontend; the animated Turing avatar is Mason's
/frontend Jake's original React front end (kept for credit and history)
/server   Express API + conversation engine + JSON data
/docs     Requirements, architecture, API contract, decisions, dev log
/archive  Mason's early prototype (credit and history, not the submitted app)
/experiments  Spikes: small tests of ideas (not part of the final app)
```

## Getting started
Needs Node 20 or later. Run the commands **inside `server/` and `client/`**.

```bash
# 1. API (port 3001)
cd server
npm install
npm start

# 2. Client (port 5173), in a second terminal
cd client
npm install
npm run dev
```
Open http://localhost:5173. Tests: `npm test` in either folder. More detail: [SERVER_README.md](SERVER_README.md) and [client/CLIENT_README.md](client/CLIENT_README.md).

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
3. Open a PR using the template; a teammate reviews and comments where possible.
4. CI runs on every PR and must pass before merging.

## AI use
AI tools were used to help with planning and code, including Claude to help build the React client and review the backend; see the report's AI acknowledgement section. The core conversational logic is the team's own implementation.
