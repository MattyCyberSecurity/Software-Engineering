# Requirements – Alan Turing Interactive Conversation

> **Status: DRAFT.** To be reviewed and prioritised by the whole team (library session).
> Wording follows the Week 3 lecture: **shall** = mandatory (Must), **should** = recommended (Should), **may** = optional (Could), **will** = statement of fact.
> Each requirement is **atomic, verifiable, traceable, consistent and clear**. "Verified by" links it to a test (T-…) or manual check (M-…).

## How requirements were identified
- **Gather:** coursework brief and rubric, team discussion, review of comparable experiences (museum guides, interactive fiction, messaging-app chatbots)
- **Analyse:** personas and a user journey map (below) to clarify who the users are and what they need
- **Specify:** atomic "shall/should/may" statements with MoSCoW priority
- **Validate:** checked with peers and refined after prototype and user testing (recorded in `docs/meetings/` and `docs/dev-log.md`)

---

## Context of use
- **Who:** students and the general public curious about computing history
- **What:** have a guided conversation with Alan Turing and discover his ideas and life
- **Where:** a web browser on a laptop or phone (e.g. in class, on a commute, in a museum)
- **Why:** to learn about Turing in a more engaging way than reading a web page
- **The figure:** **Alan Turing will be portrayed at Manchester University in 1950.** (statement of fact)

## Personas (draft, refine to 2–3)
**Priya, 17, A-level Computer Science student**
- *Goals:* understand who Turing was for her coursework, quickly
- *Frustrations:* long walls of text; boring history websites
- *Context:* uses her phone on the bus
- *Quote:* "Just show me the interesting bits."

**David, 52, museum visitor (Bletchley Park enthusiast)**
- *Goals:* go deeper into the codebreaking story; enjoys puzzles
- *Frustrations:* small text, unclear buttons
- *Context:* laptop at home, unhurried

## User journey (summary; full map in `docs/journey-map.png`)
Arrive → read intro → begin conversation → choose topics → trust grows → unlock secret topic → attempt cipher puzzle → reach ending → read "About Alan Turing" → restart a different path

## User stories (with acceptance criteria)
| ID | Story | Acceptance criteria | Est. |
|---|---|---|---|
| US1 | As a student, I want to choose what to ask Turing so that I can explore the topics I'm interested in. | Choices shown as buttons; clicking shows Turing's reply; the history stays visible | 3 |
| US2 | As a visitor, I want Turing to react to how I treat him so that the conversation feels real. | Polite or rude choices change trust; the trust meter updates; some topics unlock only at high trust | 5 |
| US3 | As a puzzle lover, I want to try cracking one of Turing's codes so that I experience his work. | Puzzle shown; typed answer checked; hint and skip available; correct answer unlocks content | 5 |
| US4 | As a returning user, I want different endings so that it's worth playing again. | ≥ 3 endings depending on choices; summary shown; restart button | 3 |
| US5 | As a phone user, I want the chat to fit my screen so that I can use it on the bus. *(non-functional)* | No horizontal scrolling at 360 px; buttons are easy to tap | 2 |
| US6 | As a user, I want to know when Turing is "thinking" or offline so that I don't think it froze. *(non-functional)* | Typing indicator; online/offline status shown | 2 |

---

## Functional requirements

### 1. Starting and running the conversation
| ID | Requirement | Rationale | MoSCoW | Verified by |
|---|---|---|---|---|
| FR1.1 | The system shall display an introduction page explaining who Alan Turing is. | Orients first-time users (US1) | M | M-UI-01 |
| FR1.2 | The introduction page shall provide a button that starts the conversation. | Clear entry point | M | M-UI-01 |
| FR1.3 | The system shall display Turing's opening message when a conversation starts. | Core loop | M | T-API-01 |
| FR1.4 | The system shall display 2–4 response options with each Turing message. | Guided conversation (Week 9) | M | T-ENG-01 |
| FR1.5 | The system shall display Turing's next message after the user selects an option. | Core loop (US1) | M | T-API-02 |
| FR1.6 | The system shall keep all previous messages visible in a scrollable history. | Context; messaging-app mental model | M | M-UI-02 |
| FR1.7 | The system shall allow the user to restart the conversation. | Recovery and replay (US4) | M | T-API-06 |
| FR1.8 | The system should resume the user's conversation after a page refresh. | Robustness | S | T-API-05 |

### 2. Choices that influence progression
| ID | Requirement | Rationale | MoSCoW | Verified by |
|---|---|---|---|---|
| FR2.1 | The system shall maintain a trust score between 0 and 10 for each conversation. | Choices must have meaningful effect (brief, US2) | M | T-ENG-03 |
| FR2.2 | The system shall change the trust score according to the option selected. | Meaningful choices | M | T-ENG-03 |
| FR2.3 | The system shall prevent locked topics from being selected until their trust threshold is reached. | Progression (US2) | M | T-ENG-04, T-API-04 |
| FR2.4 | The system should display the current trust level visually. | Feedback (Week 4 design principles) | S | M-UI-03 |
| FR2.5 | The system should display locked options as disabled. | Visibility of system state | S | M-UI-04 |
| FR2.6 | The system should display a hint explaining why an option is locked. | Avoids confusion | S | M-UI-04 |
| FR2.7 | The system should allow Turing to refer back to topics already discussed. | "Maintain context" (Week 9) | S | T-ENG-05 |
| FR2.8 | The system may change Turing's portrait to reflect his current mood. | Persona and rich content (Week 9) | C | M-UI-05 |

### 3. Cipher puzzle
| ID | Requirement | Rationale | MoSCoW | Verified by |
|---|---|---|---|---|
| FR3.1 | The system should present a cipher puzzle that the user answers by choosing one of several buttons (changed from typed text, see #10). | Turing-themed interaction (US3) | S | T-API-07 |
| FR3.2 | The system should accept puzzle answers regardless of letter case. | Forgiving input | S | T-ENG-07 |
| FR3.3 | The system should provide a hint for the puzzle on request. | Avoids getting stuck | S | T-ENG-08 |
| FR3.4 | The system should allow the user to skip the puzzle. | Avoids getting stuck | S | T-ENG-08 |
| FR3.5 | The system should increase trust when the puzzle is solved. | Rewards effort | S | T-ENG-07 |

### 4. Endings
| ID | Requirement | Rationale | MoSCoW | Verified by |
|---|---|---|---|---|
| FR4.1 | The system shall provide at least three different endings. | Choices shape the outcome (US4) | M | T-ENG-09 |
| FR4.2 | The system shall select the ending based on the final trust score. | Meaningful choices | M | T-ENG-09 |
| FR4.3 | The system should include a "reverse Turing Test" ending. | Ties to Turing's legacy | S | T-ENG-10 |
| FR4.4 | The system should show a summary of topics discussed at the end. | Closure | S | M-UI-06 |

### 5. Information and context
| ID | Requirement | Rationale | MoSCoW | Verified by |
|---|---|---|---|---|
| FR5.1 | The system shall provide an "About Alan Turing" page covering his whole life. | Historical accuracy | M | M-UI-07 |
| FR5.2 | The About page shall display a content note before describing his prosecution and death. | Ethical handling of sensitive topics | M | M-UI-07 |
| FR5.3 | The system should list the historical sources used. | Credibility | S | M-UI-08 |
| FR5.4 | The system should show whether the server is online. | Week 9 microinteraction (US6) | S | M-UI-09 |
| FR5.5 | The system should show a typing indicator before each Turing message. | Mental model (US6) | S | M-UI-10 |

### Won't (this time)
- User accounts and login: not needed, and they would add personal-data risk.
- Free-text conversation powered by an LLM: forbidden by the brief for the core experience.
- Voice input/output: out of scope for the timeframe.

---

## Non-functional requirements
| ID | Category | Requirement | Rationale / standard | MoSCoW | Verified by |
|---|---|---|---|---|---|
| NFR1 | Responsiveness | The interface shall display without horizontal scrolling at widths from 360 px to 1920 px. | Mobile users (US5) | M | Screenshots at 360/768/1440 |
| NFR2 | Accessibility | Text shall have a contrast ratio of at least 4.5:1. | WCAG 2.2 AA | M | Lighthouse / axe |
| NFR3 | Accessibility | All interactive elements shall be operable by keyboard. | WCAG 2.2 AA | M | M-A11Y-01 |
| NFR4 | Accessibility | New messages should be announced to screen readers. | WCAG 2.2 (status messages) | S | M-A11Y-02 |
| NFR5 | Performance | The API shall respond within 1 second, 95% of the time. | Week 3 example NFR | M | T-PERF-01 |
| NFR6 | Security | The server shall reject invalid request data with HTTP 400. | OWASP Top 10: injection | M | T-SEC-01..03 |
| NFR7 | Security | The server shall enforce locked topics regardless of what the client sends. | "No one should be able to cheat" (Week 3) | M | T-SEC-04 |
| NFR8 | Security | The server shall reject request bodies larger than 10 kb. | Denial-of-service protection | M | T-SEC-05 |
| NFR9 | Security | The server should accept requests only from the client's origin (CORS). | OWASP: misconfiguration | S | Code review |
| NFR10 | Privacy | The system shall not store personal data beyond the session. | GDPR data minimisation | M | Code review |
| NFR11 | Robustness | The interface shall display an error message when the server cannot be reached. | Graceful failure | M | M-ROB-01 |
| NFR12 | Robustness | The server shall check at startup that every option leads to an existing message. | Prevents dead ends | M | T-DATA-01 |
| NFR13 | Maintainability | Significant functions and components shall have JSDoc comments. | Week 3 example: "documentation standards"; rubric | M | Code review |
| NFR14 | Maintainability | The codebase shall pass ESLint with no errors. | Week 3 example: "linting standards" | M | `npm run lint` |
| NFR15 | Usability | At least 4 of 5 test users should reach an ending without help. | Usability goal | S | User testing |
