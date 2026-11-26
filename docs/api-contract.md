# API Contract (v0.2 – DRAFT)

> Defined **before** building the routes, as in the Week 8 lab ("Your API Contract").
> Agreed between backend, engine and frontend. Change it only through a PR that the whole team can see.

Server: `http://localhost:3001` (Express, `cors()`, `express.json()`, `express.static("public")`)
Errors always use the lab format: `res.status(code).json({ error: "message" })`

---

### 1. `GET /api/health`
Used by the client's online/offline indicator (Week 9 lecture).
→ `{ "status": "ok" }`

### 2. `GET /api/figure`
Info for the Home and About pages.
→ `{ "name": "Alan Turing", "years": "1912–1954", "setting": "Manchester, 1950", "summary": "...", "sources": ["..."] }`

### 3. `POST /api/conversation`
Starts a new conversation.
→ `{ "id": "abc123", "message": BotMessage, "trust": 3 }`

### 4. `GET /api/conversation/:id`
Resume after a refresh.
→ `{ "message": BotMessage, "trust": 3, "history": [ { "sender": "user", "text": "..." } ] }`
→ `404 { "error": "Conversation not found" }`

### 5. `POST /api/conversation/:id/choice`
Body: `{ "choiceId": "how_test" }`
→ `{ "message": BotMessage, "trust": 4 }`
→ `400 { "error": "choiceId is required" }`
→ `400 { "error": "That option is locked" }` (the server checks this, so the client can't cheat)
→ `404 { "error": "Conversation not found" }`

### 6. `POST /api/conversation/:id/puzzle`
Body: `{ "answer": "hello" }` or `{ "action": "hint" }` or `{ "action": "skip" }`
→ `{ "correct": true, "message": BotMessage, "trust": 6 }`
→ `{ "correct": false, "text": "Not quite, try again." }`
→ `{ "hint": "Each letter was shifted forward by three." }`

### 7. `DELETE /api/conversation/:id`
Ends the conversation. → `{ "status": "deleted" }`

---

## `BotMessage`
Extends the Week 9 lecture's response shape (`text`, `media`, `media_type`, `responseOptions`):
```json
{
  "text": "I've been pondering a question: can machines think?",
  "media": "/images/turing_curious.jpg",
  "media_type": "image",
  "mood": "curious",
  "type": "dialogue",
  "responseOptions": [
    { "id": "how_test", "label": "How would you test that?" },
    { "id": "war", "label": "What did you do in the war?", "locked": true, "hint": "He seems guarded. Build more trust first." }
  ]
}
```
- `type` is `"dialogue"`, `"puzzle"` or `"ending"`.
- The client never receives `next` IDs, trust effects or puzzle answers. Those stay on the server.

## Notes
- Conversations are stored in memory (a JavaScript `Map`) and lost when the server restarts. This is an accepted limitation, documented in the report.
- Validation is done by small checks in each route (is it a string? is it too long? does it exist?).
