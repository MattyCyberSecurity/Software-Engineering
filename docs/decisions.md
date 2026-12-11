# Design Decision Log

> Short records of significant decisions, why we made them, and what we rejected. They feed directly into the report's Design and Process sections.
> Status: **Proposed** → **Accepted** (date) / **Rejected** / **Superseded**.

---

### ADR-001: Monorepo with `/client` and `/server`
- **Status:** Proposed
- **Context:** Four people working on a React frontend and an Express backend that share an API contract.
- **Decision:** One repository with `/client`, `/server` and `/docs` folders.
- **Alternatives:** Two separate repos. Rejected: harder to keep the API contract in sync, and evidence split across repos.
- **Consequences:** One PR can update both sides of an API change; CI runs both.

### ADR-002: JavaScript with JSDoc (instead of TypeScript), following lab patterns
- **Status:** Proposed – *confirm at session*
- **Context:** Mixed experience levels and a short timeframe (3 weeks). The unit's labs use JavaScript ("no need for TypeScript yet"). The rubric explicitly rewards JSDoc.
- **Decision:** JavaScript (ES modules, `"type": "module"`) written in the style of the Week 4–9 labs (see `coding-conventions.md`), with JSDoc on all significant functions, components and modules.
- **Alternatives:** TypeScript. Stronger type safety, but a learning curve for some members and slower progress.
- **Consequences:** Less compile-time checking, mitigated by input checks in each route, tests and ESLint.

### ADR-003: Conversation state held on the server
- **Status:** Proposed
- **Context:** Choices unlock content based on trust. If state lived only in the browser, users could edit it and skip locks.
- **Decision:** The server keeps the state per `sessionId` (in-memory `Map` with a 2-hour expiry). The client only receives what it needs to display.
- **Alternatives:** Client-side state (insecure, rejected); a database (unnecessary complexity for the scope).
- **Consequences:** Sessions are lost on server restart. This is an accepted, documented limitation.

### ADR-004: Data-driven engine with no LLM for the core conversation
- **Status:** Accepted (required by brief)
- **Context:** The brief forbids an LLM for core conversational functionality.
- **Decision:** All dialogue is authored in `turing.json`; the engine is pure JavaScript functions that interpret it.
- **Consequences:** Content quality depends on our writing; fully testable and predictable. Any optional AI extension would go through Express and be clearly separated.

### ADR-005: Handling sensitive historical topics
- **Status:** Proposed
- **Context:** Turing's 1952 prosecution for homosexuality, his chemical castration and his 1954 death are important but sensitive.
- **Decision:** The conversation is set in 1950, so these events have not happened in-character. An "About Alan Turing" page covers his full life respectfully, with a content note, sources and the 2013 pardon / 2017 "Turing Law". These events are never used as game mechanics or choices.
- **Alternatives:** Ignore them (historically dishonest); include them in the dialogue (risks trivialising them).
- **Consequences:** Ethical, accurate presentation; evidences the "legal and ethical principles" learning outcome.

### ADR-007: Guided conversation (buttons) rather than free text
- **Status:** Proposed
- **Context:** The Week 9 lecture compares guided and exploratory chat. Without an LLM we cannot understand arbitrary text well.
- **Decision:** Guided conversation with quick-reply buttons. One small text input is used only for the cipher puzzle.
- **Alternatives:** Keyword matching on free text. More expressive, but unpredictable, and it often fails ("It's dumb", Week 9).
- **Consequences:** Lower cognitive load, predictable and testable responses; less freedom for the user.

### ADR-008: Process model = lightweight Scrum/Kanban
- **Status:** Proposed
- **Context:** Week 2 compared Waterfall, Agile, Scrum and Kanban. We have 3 weeks and two members with part-time jobs.
- **Decision:** Kanban board (To Do → In Progress → Review → Done) with weekly milestones (sprints), plus a short weekly sync instead of daily stand-ups.
- **Alternatives:** Waterfall (too rigid for discovering requirements through testing); full Scrum (too many ceremonies for our availability).
- **Consequences:** Flexible, visible progress; relies on everyone keeping the board up to date.

### ADR-006: Setting = Manchester University, 1950
- **Status:** Proposed
- **Context:** The setting fixes what Turing knows and can say.
- **Decision:** Manchester, 1950: the year of "Computing Machinery and Intelligence".
- **Alternatives:** Bletchley 1941 (narrower; mostly secret); Wilmslow 1952 (overlaps with the sensitive period).
- **Consequences:** Covers early life, the Turing Machine, computers and AI; his wartime work stays secret, which becomes a trust-locked mechanic.
