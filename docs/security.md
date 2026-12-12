# Security – Threat Table

Owner: tgcwrightiscool (Backend / API & Security) · Issue #12 · Requirements NFR6–NFR9

The app has no logins, payments or personal data, so the main risks are **bad input crashing the server**, **users cheating past locked topics**, and **leaking internal details**. We used the OWASP Top 10 as a checklist and tested each mitigation where we could.

## Threats, mitigations and evidence

| # | Threat | OWASP category | Mitigation (where in the code) | Evidence |
|---|--------|----------------|--------------------------------|----------|
| 1 | Request with no body or wrong types crashes the server | A04 Insecure Design | `req.body \|\| {}`; `choiceId` must be text of 1–50 characters → 400 (`server.js`) | T-SEC-01, T-SEC-03, issue #50 |
| 2 | Broken JSON shows an HTML page with a stack trace and file paths | A05 Security Misconfiguration | Error-handling middleware returns short JSON errors, never the stack trace | T-SEC-02, issue #50 |
| 3 | User sends the id of a **locked** option to skip ahead or raise trust | A01 Broken Access Control | Conversation state is kept on the server; `applyChoice` re-checks `requires` (trust, flags, topics) on every choice | T-SEC-04, engine tests |
| 4 | Very large request bodies slow down or crash the server | Denial of service | `express.json({ limit: "10kb" })` → 413 | T-SEC-05 |
| 5 | Another website calls our API from a visitor's browser | A05 Security Misconfiguration | `cors({ origin: CLIENT_ORIGIN })`, only the React app's origin (#3) | T-SEC-06 |
| 6 | Unknown URLs return Express's default HTML page | A05 Security Misconfiguration | JSON 404 handler `{ error: "Not found" }` | "unknown routes" test |
| 7 | Guessing someone else's conversation id | A01 Broken Access Control | Ids come from `crypto.randomUUID()` (122 random bits), not 1, 2, 3… | Code review |
| 8 | Seeing the puzzle answer in the browser's network tab | A04 Insecure Design | Options are sent as `{ id, label }` only; which one is right (`next`, `effects`) stays on the server | Code review (`toBotMessage` in `engine.js`) |
| 9 | Known vulnerabilities in npm packages | A06 Vulnerable Components | Only 2 dependencies (express, cors); `npm audit --audit-level=high` runs in CI (#5); Dependabot alerts (#14) | CI log, `npm audit`: 0 vulnerabilities |
| 10 | Secrets (API keys, passwords) committed to GitHub | A02 Cryptographic Failures | The app needs no secrets; `.gitignore` excludes `.env`; GitHub secret scanning (#14) | Repo settings screenshot |
| 11 | Text injected as HTML into the page (XSS) | A03 Injection | Dialogue comes only from our own JSON; React escapes text by default. Frontend rule: never use `dangerouslySetInnerHTML` | Frontend code review |

## Known limitations (accepted risks)

We chose not to fix these because of the deadline. They are recorded honestly for the report:

- **Conversations are kept in memory.** They are lost when the server restarts. A real deployment would use a database. The growth risk is now handled: the server keeps at most 1,000 conversations, deletes any idle for 1 hour, and replies `503` when full (tests T-SEC-07 and T-SEC-08).
- **No rate limiting.** One user could send many requests quickly. A package such as `express-rate-limit` would fix this.
- **No HTTPS locally.** Fine for `localhost`; a deployed version would sit behind HTTPS.

## How to re-run the checks

```bash
cd server
npm test        # engine, API and T-SEC tests
npm audit       # dependency check
```
