# Handover: Backend → Matty

**From:** tgcwrightiscool (Backend / API & Security) · **To:** Matty (Engine & Data) · **Written:** Thu 10 Dec 2026, late
**Deadline:** Tue 15 Dec 2026, 12:00 · **Repo:** https://github.com/MattyCyberSecurity/Software-Engineering

A read-only ZIP snapshot of every branch was also shared for browsing in VS Code.
Do your work in a proper clone of the repo (step 1 below), so your commits count as your GitHub evidence.

---

## 1. Start here (10 minutes)

1. Accept the collaborator invite to the repo (check your email or github.com/notifications). If there isn't one, message me and I'll send it in the morning.
2. Clone the repo and run the server:
   ```bash
   git clone https://github.com/MattyCyberSecurity/Software-Engineering.git
   cd SE-Assignment-Alan-Turing
   git fetch --all
   git checkout docs/12-security   # the newest branch, has all the code so far
   cd server
   npm install
   npm test                        # should say: pass 25, fail 0
   npm start                       # http://localhost:3001/api/health → {"status":"ok"}
   ```
3. If you're using Claude Code: connect your GitHub at claude.ai/code, pick this repo, and paste section 7 below as your first message.

---

## 2. What I've done (all as PRs, nothing merged yet)

Each PR is **stacked** on the one before it, so they must be merged **in this order**. Review each one (leave at least one comment), then merge.

| Order | PR | Branch | What it adds | Closes |
|---|---|---|---|---|
| 1 | #52 | `docs/initial-planning` | Planning docs: requirements (FR/NFR, personas, user stories), architecture, API contract, decisions (ADRs), coding conventions, backlog, PR/issue templates | #1 |
| 2 | #54 | `feature/3-express-server` | Express server (Week 8/9 lab style), `GET /api/health` | #2 |
| 3 | #55 | `feature/17-conversation-engine` | `data/turing.json` (25 nodes, 4 endings, British 1950 voice), `engine.js` (trust 0–10, locked options, topic memory, endings), 10 engine tests | #18 |
| 4 | #56 | `feature/8-conversation-routes` | Conversation routes (start / resume / choose / delete). v1 had real bugs found with curl (issue #50) → fixed in a separate commit + 12 API tests | #7, #50 |
| 5 | #57 | `docs/api-guide` | `docs/api-guide.md`: how the frontend calls the API, with a Week 9-style example | – |
| 6 | #58 | `feature/11-figure-and-portraits` | `GET /api/figure` (timeline, sources, content note), `express.static("public")` with a placeholder portrait | #11, #15 |
| 7 | #59 | `feature/4-cors` | CORS limited to the React app (`http://localhost:5173`), test T-SEC-06 | #3 |
| 8 | #60 | `feature/6-ci` | GitHub Actions: `npm ci`, `npm test`, `npm audit` on every PR (already passing ✅) | #5 |
| 9 | #61 | `docs/12-security` | `docs/security.md`: 11-threat OWASP table + known limitations | #12 |
| 10 | #62 | `docs/handover` | This handover note (`docs/handover.md`) | – |
| any time | #53 | `docs/report-template` | Report draft in markdown + evidence checklist | – |

> ⚠️ **When merging, choose "Create a merge commit", NOT "Squash and merge".** Squashing breaks the stacked PRs after it and loses the individual commits we need as evidence.
> After merging one PR, GitHub automatically updates the next one; its diff then gets smaller.

Also done: issue #10 closed (the cipher puzzle uses buttons, not a typed answer; FR3.1 updated), issue #49 opened (ending balance, see below).

**Tests:** 25 passing (10 engine + 15 API/security). Run `npm test` in `server/`.

---

## 3. How the backend works (2-minute version)

```
React client  ──fetch JSON──►  server.js (Express routes, validation, errors)
                                   │
                                   ▼
                               engine.js (pure functions, no Express)
                                   │ reads
                                   ▼
                               data/turing.json (dialogue nodes + endings)
```

- **`server/data/turing.json`**: `config` (start node, trust 3, range 0–10, `endings` checked in order) + `nodes`. Each node has `text`, `mood`, optional `textIf` variants, `topic`, and `choices`. Each choice has `id`, `label`, `next`, optional `effects.trust`, `requires` (`trustMin`, `flags`, `topics`), `once`, `lockedHint`. `next: "@ending"` lets the engine pick the ending.
- **`server/engine.js`** (129 lines, all JSDoc'd): `startConversation(data)`, `applyChoice(data, state, choiceId)` returns `{ state }` or `{ error }`, `toBotMessage(data, state)` (what is sent to the client), plus `meetsRequirements`, `pickEnding`, `clamp`.
  State = `{ nodeId, trust, flags, topics, chosen, ended }`. **The server keeps the state**, so the client can't cheat past locked topics (test T-SEC-04).
- **`server/server.js`** (136 lines): routes below, conversations kept in a `Map`, JSON error handler (no stack traces), 10 kb body limit, CORS.

| Route | Does |
|---|---|
| `GET /api/health` | `{ status: "ok" }` |
| `GET /api/figure` | Turing info for the Home/About page |
| `POST /api/conversation` | Start → `201 { id, message, trust }` |
| `GET /api/conversation/:id` | Resume → `{ message, trust, history }` |
| `POST /api/conversation/:id/choice` | Body `{ choiceId }` → next `{ message, trust }` |
| `DELETE /api/conversation/:id` | Restart |

`message` = `{ text, mood, type, ending, responseOptions: [{ id, label, locked?, hint? }] }`. Full details: `docs/api-guide.md`.

---

## 4. What you need to do next (in priority order)

Make **one branch per issue** (e.g. `feature/16-data-validator`), small commits, open a PR with `Closes #N` in the description, and ask me to review in the morning. Don't push to `main` directly.

### Tonight: what you could realistically finish

| # | Task | Issue | Size | Done when |
|---|---|---|---|---|
| 1 | **Review + merge PRs #52 → #62** in the order above (merge commits!). A short comment on each, e.g. "Ran npm test, 25 pass, routes look good". | – | 30–45 min | All merged, `main` has `server/`, CI green |
| 2 | **Data validator test**: new `server/data.test.js` that checks every `next` points to a real node (or `"@ending"`), every ending in `config.endings` exists, every node can be reached from `intro`, and no choice ids repeat inside a node. | #17 | S | `npm test` passes with the new tests |
| 3 | **Fix the ending balance.** At the moment the "reverse Turing Test" ending (the special one) happens in **68%** of random playthroughs, so it's too easy. Make it harder, e.g. `trustMin: 8` plus topics `imitation_game` **and** `puzzle`, and/or lower some `effects.trust` values. Re-check with a quick random playthrough script (e.g. 1000 runs; don't commit the script) and write the before/after numbers in the issue and `docs/dev-log.md`. Aim: special ending well under 30%, all 4 endings reachable. | #49 | S–M | Numbers recorded, tests still pass |
| 4 | **Conversation flowchart** for the report (Design → Conversational design). A Mermaid diagram in `docs/conversation-flow.md` (GitHub draws it automatically), showing the main path, the hub, locked options and the 4 endings. | #26 | S | Diagram renders on GitHub |
| 5 | **Update `docs/conversation-data-format.md`** so it matches the real engine: `requires.topics` (not `flags: ["discussed_…"]`), the `topics` list in state. | – | XS | Doc matches `turing.json` |

### If you have time left / tomorrow

| # | Task | Issue |
|---|---|---|
| 6 | **More dialogue**: e.g. Bletchley codebreaking (after trust 6), the Manchester Mark 1, morphogenesis, marathon running, the 1950 paper's objections. Same voice: polite, 1950s British, nothing crude. Keep sensitive topics (1952 prosecution, 1954 death) **out of the dialogue**; they're on the About page with a content note (`data/figure.json`). Run the tests + validator after. | #25 |
| 7 | **Frontend integration support** (see section 5). Help Jake/Mason call our API; don't add a free-text `/api/chat` route. | – |
| 8 | Log any **real** bug you hit as an issue (labels `bug` + `trial-and-error`), then fix it in its own PR. That is our trial-and-error evidence, and it has to be genuine. | – |

---

## 5. Frontend situation (important)

- **Jake** (frontend/design) has a working React UI (Vite, portrait, speech bubbles, responsive CSS) **but it isn't in the repo yet**, and it was built for a **free-text** API (`POST /api/chat` → `{ reply }`).
- **Our backend is button-based** (guided conversation, Week 9 lecture), with trust, locked topics and endings.
- **Decision (proposed):** the frontend adapts to our API and keeps Jake's design: `chatApi.js` calls `/api/conversation` and the chat shows `responseOptions` as buttons, plus trust meter + ending + restart. It's about 40 lines on their side; `docs/api-guide.md` has an example.
- **Mason** (frontend) may have put work in your old `MattyCyberSecurity/Software-Engineering` repo. Could you check, and ask him to move it into our repo via a PR?
- Jake and Mason need to commit **their own** work (their evidence). Checkpoint: **Sat midday**. If the integration isn't working by then, we write a small adapter PR for them to review.

---

## 6. Still on my list (don't worry about these)

- #14: turn on Dependabot + secret scanning (repo settings).
- My report sections: architecture & data flow, backend implementation, testing/security, security NFRs.
- Jake's Word/Google doc is the **master report**. The markdown in `docs/report/` is just a drafting space.

### Timeline to the deadline

| Day | Goal |
|---|---|
| Fri 11 | All backend PRs merged; #17, #49, #26 done; frontend in repo |
| Sat 12 | Frontend calls our API (buttons, trust, endings, About page) |
| Sun 13 | Bug fixing, user testing with 2–3 people, screenshots, report writing |
| Mon 14 | Record video (≤ 6 min), finish report, peer evaluations |
| Tue 15 | Submit before **12:00** (ZIP without `node_modules`, video, PDF report) |

---

## 7. Paste this to your Claude

> I'm Matty, Engine & Data on a 4-person Bournemouth University Software Engineering (L5) group project: an interactive conversation with Alan Turing (Manchester, 1950). React frontend + Express backend in JavaScript. Repo: MattyCyberSecurity/Software-Engineering. Deadline Tue 15 Dec 12:00. Read `HANDOVER.md`, `docs/api-guide.md`, `docs/coding-conventions.md` and `server/` first.
>
> Rules:
> - The conversation must be driven by our own structured JSON + logic. **No LLM for the core conversation.**
> - Keep code **small and in the style of our labs**: Express 5 with `"type": "module"`, `import express from "express"`, `JSON.parse(fs.readFileSync(...))`, `app.get("/api/...", (req, res) => {...})`, `res.status(404).json({ error: "..." })`, a `// ----` comment block above each route, JSDoc on functions. Tests use Node's built-in `node --test` (no Jest).
> - One branch per issue, small commits, PR with `Closes #N`, never push to `main`, merge with merge commits (not squash).
> - Trial-and-error evidence must be **genuine**: never write deliberately broken code. If something really goes wrong, log it as an issue (labels `bug`, `trial-and-error`), fix it in its own commit, and add a test.
> - No throwaway prototype/experiment code in the repo.
> - Dialogue: polite 1950s British voice, nothing crude; sensitive history stays on the About page.
> - Explain what you do so I learn, and keep `docs/dev-log.md` updated.
>
> My tasks in order: merge PRs #52 → #62 (after reviewing), #17 data validator test, #49 ending balance (reverse-test ending is reached 68% of random playthroughs, too easy), #26 Mermaid flowchart, update `docs/conversation-data-format.md`, then #25 more dialogue.

---

*AI note: this handover and the backend code were written with Claude Code (AI use Tier 3, declared in the report). The team reviews every PR before merging.*
