# API Contract (v1.0)

> Defined **before** building the routes, as in the Week 8 lab ("Your API Contract"), then updated to match what was built. Change it only through a PR the whole team can see.
> **Changed from v0.2:**
> - removed `POST /api/conversation/:id/puzzle`: the cipher puzzle became ordinary dialogue buttons (#10), so it uses the normal choice route
> - error messages, the figure fields and the message fields now match the real server
>
> Worked examples for the frontend: [api-guide.md](api-guide.md).

Server: `http://localhost:3001`. Express with:
- `cors({ origin: CLIENT_ORIGIN })` (default `http://localhost:5173`)
- `express.json({ limit: "10kb" })`
- `express.static("public")`

Errors always use the lab format: `res.status(code).json({ error: "message" })`, and never include a stack trace.

---

### 1. `GET /api/health`
Used by the client's online/offline indicator (Week 9 lecture).
→ `{ "status": "ok" }`

### 2. `GET /api/figure`
Info for the Home and About pages.
→ `{ "name", "years", "setting", "summary", "portrait", "contentNote", "timeline": [ { "year", "event" } ], "sources": [ "APA reference" ] }`

### 3. `POST /api/conversation`
Starts a new conversation.
→ `201 { "id": "uuid", "message": BotMessage, "trust": 3 }`

### 4. `GET /api/conversation/:id`
Resume after a refresh.
→ `{ "message": BotMessage, "trust": 3, "history": [ { "sender": "turing" | "user", "text": "..." } ] }`
→ `404 { "error": "Conversation not found" }`

### 5. `POST /api/conversation/:id/choice`
Body: `{ "choiceId": "how_test" }`. Used for every answer, including the puzzle.
→ `{ "message": BotMessage, "trust": 4 }`
→ `400 { "error": "choiceId must be text of 1-50 characters" }`
→ `400 { "error": "That option isn't available" }`
→ `400 { "error": "That option is locked" }` (the server checks this, so the client can't cheat)
→ `400 { "error": "The conversation has ended" }`
→ `404 { "error": "Conversation not found" }`

### 6. `DELETE /api/conversation/:id`
Ends the conversation (e.g. "Start again").
→ `{ "status": "deleted" }`
→ `404 { "error": "Conversation not found" }`

### Any route
→ `400 { "error": "Request body must be valid JSON" }`
→ `413 { "error": "Request body is too large" }` (over 10 kb)
→ `404 { "error": "Not found" }` (unknown route)
→ `503 { "error": "The server is busy, please try again later" }` (`POST /api/conversation` when 1,000 conversations are open; idle ones are deleted after 1 hour)
→ `500 { "error": "Something went wrong" }` (details are logged on the server only)

---

## `BotMessage`
Based on the Week 9 lecture's response shape (`text`, `responseOptions`). We send `mood` instead of `media`, and the client picks the portrait from it:
```json
{
  "text": "I call it the Imitation Game. A judge types questions on a teleprinter...",
  "mood": "delighted",
  "type": "dialogue",
  "responseOptions": [
    { "id": "accept", "label": "Do you think people will accept that?" },
    { "id": "hub_war", "label": "What did you do in the war?", "locked": true, "hint": "He goes rather quiet. Perhaps build more trust first." }
  ]
}
```
- `type` is `"dialogue"` or `"ending"`. When it's `"ending"`, `ending` is `{ "title", "summary" }` and `responseOptions` is empty.
- `mood` is one of `neutral`, `curious`, `guarded`, `delighted`, `amused`, `wistful`.
- The client never receives `next` ids, trust effects or which puzzle answer is right. Those stay on the server.

## Notes
- Conversations are stored in memory (a JavaScript `Map`) and lost when the server restarts. This is an accepted limitation, documented in `docs/security.md`.
- Validation is done by small checks in each route (is it a string? is it too long? does it exist?).
- The dialogue file is checked by `validateData()` at startup.
