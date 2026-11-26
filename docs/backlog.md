# Initial Backlog: GitHub Issues to Create

> Create these as GitHub issues at the library session. Each has a title, label(s), owner, milestone and acceptance criteria (paste them as a checklist in the issue body).
> M1 = Foundations (due 1 Dec) · M2 = Features (due 8 Dec) · M3 = Polish & Submit (due 13 Dec)

## You: Backend / API & Security
| # | Title | Labels | MS | Acceptance criteria |
|---|---|---|---|---|
| B1 | Add planning docs, PR and issue templates | docs | M1 | `/docs` committed; PR template in `.github/` |
| B2 | Scaffold Express server (Week 9 lab style) with health endpoint | backend | M1 | `node server.js` starts on port 3001; `GET /api/health` → `{status:"ok"}` |
| B3 | Basic security: body size limit, CORS limited to client URL | backend, security | M1 | Large body → 413; other origins blocked; noted in dev-log |
| B4 | Consistent error responses | backend | M1 | All errors use `{ error: "message" }` (lab format); unknown routes → 404; no stack traces |
| B5 | Set up CI (lint + tests on every PR) | testing | M1 | GitHub Actions green on PR; fails if tests fail |
| B6 | Store conversations in a Map | backend | M1 | create / get / delete conversation by id |
| B7 | Conversation routes (start, get, choice, delete) | backend | M2 | Match `api-contract.md`; Supertest tests T-API-01..06 |
| B8 | Input checks in each route | backend, security | M2 | Missing / wrong type / too long → 400; tests T-SEC-01..03 |
| B9 | Puzzle route | backend | M2 | Answer / hint / skip; answer never sent to client; T-API-07 |
| B10 | `GET /api/figure` endpoint | backend | M2 | Returns figure info + sources |
| B11 | Security tests + threat table in docs | security, docs | M3 | `docs/security.md` threat table; T-SEC-04 (tampering) passes |
| B12 | Enable Dependabot, secret scanning; run `npm audit` | security | M1 | Settings on; audit clean or justified |
| B13 | Serve Turing portraits with `express.static` | backend | M2 | Images load from `/images/...` (Week 9) |

## Matty: Conversation Engine & Data
| # | Title | Labels | MS | Acceptance criteria |
|---|---|---|---|---|
| E1 | Sample `turing.json` with 5 nodes | engine, content | M1 | Follows `conversation-data-format.md` |
| E2 | Data validator `validateData()` | engine, testing | M1 | Implements validation rules 1–6; T-DATA-01; runs at startup |
| E3 | Core engine: `startConversation`, `applyChoice`, `toBotMessage` | engine | M1 | Pure functions with JSDoc; T-ENG-01..02 |
| E4 | Trust effects + clamping 0–10 | engine | M2 | T-ENG-03 |
| E5 | Requirements / locked choices with hints | engine, security | M2 | Locked choices rejected; T-ENG-04 |
| E6 | Topic memory + `textIf` variants | engine | M2 | T-ENG-05 |
| E7 | Mood changes | engine | M2 | T-ENG-06 |
| E8 | Puzzle logic (answers, hint, skip, attempts) | engine | M2 | T-ENG-07..08 |
| E9 | Ending selection (`@ending`) | engine | M2 | ≥3 endings; T-ENG-09..10 |
| E10 | Convert full dialogue into JSON (50+ nodes) | content, engine | M2 | Validator passes; all topics covered |
| E11 | Conversation flowchart for report | docs | M2 | Diagram in `docs/` |

## Member 3: UI Design & Frontend
| # | Title | Labels | MS | Acceptance criteria |
|---|---|---|---|---|
| F1 | Wireframes: mobile + desktop | design | M1 | In `docs/wireframes/`; reviewed by the team |
| F2 | Visual style guide (1950s theme: fonts, colours, spacing) | design | M1 | `docs/style-guide.md`; contrast checked ≥ 4.5:1 |
| F3 | Scaffold React app (Vite) + React Router (Home / Chat / About) | frontend | M1 | `npm run dev`; Navbar links work (Week 7 lab) |
| F4 | `ChatBox` + `MessageBubble` (mock data) | frontend | M1 | Renders history with `.map()`; JSDoc |
| F5 | `ButtonMessage` quick replies incl. locked state + hint | frontend | M2 | Disabled + hint for locked; keyboard accessible (Week 9) |
| F6 | Connect ChatBox to backend with `fetch` (`handlePostRequest`) | frontend | M2 | Real API; error message if server down |
| F6b | Typing indicator + online/offline status (`useEffect`) | frontend | M2 | Week 9 microinteractions |
| F7 | `TrustMeter` + mood `Portrait` | frontend | M2 | Updates after each choice |
| F8 | `PuzzleInput` component | frontend | M2 | Submit / hint / skip; feedback shown |
| F9 | Ending screen + restart | frontend | M2 | Summary + restart |
| F10 | Responsive layout 360–1920 px | frontend | M2 | Screenshots at 360 / 768 / 1440 in docs |

## Member 4: Content, UX & Accessibility
| # | Title | Labels | MS | Acceptance criteria |
|---|---|---|---|---|
| C1 | Research notes + APA source list | content, docs | M1 | `docs/sources.md` with ≥ 6 sources |
| C2 | Dialogue outline: topics, key lines, branches | content | M1 | Shared doc linked; covers all topics |
| C3 | Write full dialogue (with Matty for JSON) | content | M2 | 50+ lines in Turing's voice |
| C4 | Intro page | frontend | M2 | FR1.1 |
| C5 | About Alan Turing page with content note | frontend, content | M2 | FR5.1, FR5.2 |
| C6 | Accessibility pass (keyboard, focus, aria-live, contrast) | accessibility | M3 | Lighthouse a11y ≥ 95; axe has no serious issues |
| C7 | User testing plan + run with 3–5 people | testing, docs | M3 | `docs/user-testing.md`: tasks, findings, fixes |

## Everyone (M3)
- R1 Report: own sections drafted by 11 Dec
- R2 Video script + recording by 13 Dec
- R3 Final requirements check (✅ / ⚠️ / ❌ table)
- R4 Peer evaluation forms (individual)

## Labels for trial-and-error evidence
`bug` · `trial-and-error` · `spike` · `iteration`. Whenever a test, user or teammate finds a real problem, open an issue with one of these labels, fix it in its own PR, and add a line to `docs/dev-log.md`.
