# Team Kick-off Plan (session or online call)

> Plan for the 26 Nov library session, kept as a record. Its checklists were used on the day and not updated afterwards; progress is tracked in GitHub issues and `docs/dev-log.md`.

**Goal:** leave the session with the repo running, decisions agreed, every issue assigned, and the first PR merged. Everyone should have made at least one commit.

**Assumed length:** about 3 hours. If you have less time, shorten Block 5.

---

## Before you arrive (everyone)
- [ ] GitHub account; send your username to the repo owner (tgcwrightiscool)
- [ ] Laptop has **Node.js LTS**, **Git** and **VS Code** installed (`node -v`, `git --version`)
- [ ] Accept the collaborator invite for `SE-Assignment-Alan-Turing`
- [ ] Skim `docs/coding-conventions.md`, `docs/requirements.md`, `docs/api-contract.md` and `docs/conversation-data-format.md`

---

## Block 1: Setup (0:00–0:20)
- [ ] Repo exists, is private, and all 4 have **Write** access
- [ ] Everyone clones it: `git clone https://github.com/MattyCyberSecurity/Software-Engineering.git`
- [ ] Claude GitHub App has access to the repo (owner checks https://github.com/settings/installations)
- [ ] Agree a weekly 20-minute online sync time that works around everyone's shifts

## Block 2: Key decisions (0:20–0:50)
Go through `docs/decisions.md` and mark each one **Accepted** or change it:
- [ ] Setting: **Manchester, 1950**?
- [ ] **JavaScript + JSDoc**, following the lab patterns (see `coding-conventions.md`)?
- [ ] Guided conversation with buttons (Week 9)?
- [ ] Process: Kanban board + weekly milestones (Week 2)?
- [ ] Server-side game state (sessionId)
- [ ] How to handle the sensitive topics (epilogue page + content note)
- [ ] Confirm roles (see below)
- [ ] Agree the **API contract** and the **JSON format**. These must be fixed so people can work in parallel.

## Block 3: Requirements workshop (0:50–1:20)
- [ ] Go through `docs/requirements.md` together: add, cut, and set MoSCoW priorities (check shall/should/may wording, Week 3)
- [ ] Agree 2–3 personas and sketch the user journey map on paper (Week 5), then photograph it for `docs/`
- [ ] Estimate the user stories with story points (1, 2, 3, 5, 8)
- [ ] Make sure every requirement has a "Verified by" column
- [ ] Take a photo or screenshot of any whiteboard sketches for the report

**Break (1:20–1:35)**

## Block 4: GitHub setup (1:35–2:05), owner shares their screen
- [ ] **Branch protection** on `main`: Settings → Branches → require a PR and 1 approval
- [ ] **Labels:** `backend`, `engine`, `frontend`, `design`, `content`, `testing`, `security`, `docs`, `accessibility`, `bug`, `trial-and-error`, `spike`, `iteration`
- [ ] **Milestones:** M1 Foundations (due 1 Dec), M2 Features (due 8 Dec), M3 Polish & Submit (due 13 Dec)
- [ ] **Project board** (Projects → New → Board): Backlog / To do / In progress / Review / Done
- [ ] Create issues from `docs/backlog.md`, then assign them, label them, and add them to milestones
- [ ] Turn on **Dependabot alerts** and **secret scanning** (Settings → Code security)
- [ ] 📸 Screenshot the empty board (report evidence: "start of project")

## Block 5: First real work (2:05–2:45)
| Who | Task | Branch |
|---|---|---|
| You (backend) | Commit this docs pack, PR template and issue templates | `docs/initial-planning` |
| Matty (engine) | Review your PR, then start a sample `turing.json` with 5 nodes | `feature/sample-dialogue` |
| Member 3 (UI) | Wireframes on paper or in Figma: mobile + desktop chat screen | → `docs/wireframes/` |
| Member 4 (content) | Start the dialogue outline doc (topics → key lines → sources) | Shared doc, linked in an issue |

## Block 6: First PR together (2:45–3:00)
- [ ] Everyone watches the first PR: open it → Matty reviews with **at least one real comment** → fix → approve → merge
- [ ] Write meeting notes to `docs/meetings/2026-11-26.md` (template below) and commit them
- [ ] Confirm what everyone does before the next sync

---

## Roles (confirm in Block 2)
| Person | Role | Report sections |
|---|---|---|
| You | Backend / API & Security, repo + CI | Architecture & data flow; Security & robustness |
| Matty | Conversation Engine & Data | Conversational design; Implementation example; Testing |
| Member 3 | UI Design & Frontend | UX & interface design |
| Member 4 | Content, UX & Accessibility | Project summary; Requirements; References |
| Everyone | PR reviews, Project Process, AI acknowledgement, video | |

## Timeline to the deadline (15 Dec, 12:00)
| Milestone | Dates | Done when… |
|---|---|---|
| **M1 Foundations** | 26 Nov – 1 Dec | Server + client skeletons run, CI green, engine reads JSON, wireframes agreed, 20+ dialogue nodes |
| **M2 Features** | 2 – 8 Dec | Full flow works end to end: trust, locks, puzzle, endings, styled UI on mobile + desktop. **Frontend deadline 8 Dec** |
| **M3 Polish & Submit** | 9 – 13 Dec | User testing + fixes, accessibility pass, tests complete, report, video |
| **Submit** | **14 Dec** | Upload a day early, to be safe |

---

## Meeting notes template
```markdown
# Meeting – YYYY-MM-DD
**Present:** 
**Decisions:** 
- 
**Actions:**
| Who | Action | Issue # | Due |
|---|---|---|---|
**Blockers:** 
```
