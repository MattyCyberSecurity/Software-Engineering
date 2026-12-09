# Report Draft (working copy)

> Write here first, then paste into the **official Brightspace template (.docx)** at the end. The official template is required for submission.
> **12 pages max** including figures and tables (references excluded). No cover page, no contents page. Times New Roman 10/12. Every figure and table numbered and captioned (9 pt bold italic). APA references.
> Each section lists: **owner** · **page budget** · **what to write** · **evidence to include**. Replace every `TODO`.

---

**Project Report – Group TODO**
Historical figure / project title: Alan Turing – *TODO project name*
Group members: TODO Name (ID); TODO Name (ID); TODO Name (ID); TODO Name (ID)
GitHub repository: https://github.com/MattyCyberSecurity/Software-Engineering

---

## PROJECT SUMMARY
**Owner:** Member 4 · **Budget:** 0.5 page
- [ ] Purpose of the experience and intended audience (link to personas)
- [ ] Why Alan Turing (the "can machines think?" link to a hand-built chatbot)
- [ ] Main interactions: guided choices, trust meter, locked topics, endings
- [ ] Overall solution: React + Express + JSON-driven engine; distinctive features

TODO

## REQUIREMENTS
**Owner:** Member 4 + everyone · **Budget:** 2 pages · **Source:** `docs/requirements.md`
- [ ] How requirements were identified and refined (Gather → Analyse → Specify → Validate), including scope changes and why (e.g. puzzle moved to "Could")
- [ ] Personas + user journey (Figure)
- [ ] Functional requirements table: ID, requirement (shall/should/may), rationale, MoSCoW, verified by
- [ ] Non-functional requirements table: measurable, with standards (WCAG 2.2 AA, OWASP)

| ID | Requirement | Rationale | Priority | Verified by |
|---|---|---|---|---|
| FR1.1 | TODO | TODO | M | TODO |

*Table 1. TODO caption.*

## DESIGN
### System architecture and data flow
**Owner:** tgcwrightiscool · **Budget:** 1 page · **Source:** `docs/architecture.md`, `docs/api-contract.md`
- [ ] Architecture diagram: client, server, engine, data (Figure)
- [ ] How frontend and backend communicate (API routes table)
- [ ] Justify decisions: server-side state (anti-cheat), engine separate from routes, guided buttons (cite `docs/decisions.md`)

TODO

### Conversational interaction design
**Owner:** Matty · **Budget:** 1 page · **Source:** `docs/conversation-data-format.md`
- [ ] JSON structure: nodes, choices, effects, requirements
- [ ] Flowchart of a representative path: branching, trust, locks, endings, restart (Figure)

TODO

### User experience and interface design
**Owner:** Member 3 · **Budget:** 0.75 page
- [ ] Wireframes (mobile + desktop) and the reasoning behind them (Figure)
- [ ] Persona/1950s theme; Week 4 principles (feedback, affordance, visibility) and Week 9 chat mental models
- [ ] Accessibility, navigation, responsive behaviour, trade-offs

TODO

## IMPLEMENTATION
### Frontend, backend and integration
**Owner:** tgcwrightiscool (backend) + Matty (engine) + Member 3 (frontend) · **Budget:** 2 pages
- [ ] Key React components, Express routes, state and data flow
- [ ] How the conversation runs: one short code or JSON example with commentary (show JSDoc)
- [ ] Maintainability: structure, separation of concerns, naming, error handling
- [ ] AI extension (if any): purpose, goes through Express, separate from core

TODO

### Testing, software quality, security and robustness
**Owner:** tgcwrightiscool + Matty · **Budget:** 1.5 pages
- [ ] Testing approach and results (engine tests, API tests, conversation paths, user testing, accessibility, responsive)
- [ ] **Problems found and fixed** table (from issues + `docs/dev-log.md`): this is the trial-and-error evidence
- [ ] Security measures: input checks, locked topics enforced on server, body size limit, CORS, no secrets, error responses without stack traces
- [ ] Outstanding limitations and their impact

| # | Problem found | How found | Fix | Issue / PR |
|---|---|---|---|---|
| 1 | TODO | test / user / review | TODO | #TODO |

*Table 2. Problems found and fixed during development.*

## PROJECT PROCESS
**Owner:** everyone (each writes a short paragraph on their own contribution) · **Budget:** 2 pages
- [ ] Planning and management: Kanban board, milestones, roles (contribution table)
- [ ] GitHub workflow with numbers: commits, branches, PRs, reviews, issues (screenshot of board + contributors graph)
- [ ] Iterations, changes of direction, challenges and decisions (e.g. repo access problems, team availability)
- [ ] Evaluation: requirements met? (✅ / ⚠️ / ❌ table)
- [ ] Critical reflection: what went well, what didn't; lessons; what we'd do with more time

| Member | Main contributions | Key PRs |
|---|---|---|
| TODO | TODO | #TODO |

*Table 3. Individual contributions.*

### AI use acknowledgement
**Owner:** everyone
- [ ] Which AI tools were used, and for what (planning, code generation, review, docs)
- [ ] How we checked and understood AI output
- [ ] Statement that the core conversation logic is our own structured data + application logic, not an LLM

TODO

## REFERENCES
**Owner:** Member 4 · APA 7th, excluded from page count
- Hodges, A. (1983). *Alan Turing: The enigma*. Burnett Books.
- Turing, A. M. (1950). Computing machinery and intelligence. *Mind, 59*(236), 433–460.
- Krug, S. (2014). *Don't make me think, revisited* (3rd ed.). New Riders.
- TODO: React, Express, WCAG 2.2, OWASP, image sources
