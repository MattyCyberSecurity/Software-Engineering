# API Guide for the Frontend

How the React client talks to the Express server. Everything here uses the same `fetch` pattern as the **Week 9 lab**.

## Running the server
```bash
cd server
npm install
npm start
```
The server runs at `http://localhost:3001`. Check `http://localhost:3001/api/health` shows `{"status":"ok"}`.

Every response is JSON. Errors always look like `{ "error": "message" }`.

---

## The routes

### `GET /api/health`
`{ "status": "ok" }`. Use it for the "Alan is online / offline" indicator (Week 9 lecture).

### `GET /api/figure`
Info for the Home and About pages: `{ name, years, setting, summary, portrait, sources }`. (Added in the figure/portraits PR.)

### `POST /api/conversation`
Starts a conversation. No body needed. Returns `201`:
```json
{
  "id": "d5f96a20-…",
  "trust": 3,
  "message": {
    "text": "Oh! I do beg your pardon, I didn't hear you come in…",
    "mood": "guarded",
    "type": "dialogue",
    "responseOptions": [
      { "id": "polite", "label": "Good afternoon, Dr Turing. Sorry to barge in…" },
      { "id": "brain", "label": "Is this the famous 'electronic brain'…?" },
      { "id": "messy", "label": "Bit of a mess in here, isn't it?" }
    ]
  }
}
```
**Keep the `id`.** You need it for every other request. Store it in state, and in `sessionStorage` if you want a refresh to resume.

### `POST /api/conversation/:id/choice`
Body: `{ "choiceId": "polite" }` (the `id` of the button clicked). Returns:
```json
{ "trust": 4, "message": { "text": "…", "mood": "curious", "type": "dialogue", "responseOptions": [ … ] } }
```

### `GET /api/conversation/:id`
Resumes after a refresh: `{ message, trust, history }`, where `history` is `[{ "sender": "turing" | "user", "text": "…" }]`. Returns `404` if the server restarted, so start a new conversation.

### `DELETE /api/conversation/:id`
Ends the conversation (e.g. on "Restart").

---

## What's inside `message`
| Field | Meaning | How to show it |
|---|---|---|
| `text` | What Turing says | A Turing message bubble |
| `mood` | `neutral`, `curious`, `guarded`, `delighted`, `amused`, `wistful` | Optional: change the portrait or a small label |
| `type` | `"dialogue"` or `"ending"` | If `"ending"`, show the ending screen |
| `responseOptions` | The buttons to show | One button per option (Week 9 `ButtonMessage`) |
| `responseOptions[].locked` | `true` if the user can't pick it yet | Show the button **disabled**, with `hint` underneath |
| `ending` | `{ title, summary }` (only on endings) | Ending screen + "Talk again" button |

`trust` (0–10) is next to `message`. Show it as a trust meter.

---

## Errors you might get
| Status | `error` | What the UI should do |
|---|---|---|
| 400 | `That option is locked` / `That option isn't available` | Shouldn't happen if locked buttons are disabled; show a gentle message |
| 400 | `The conversation has ended` | Show the ending screen |
| 404 | `Conversation not found` | Start a new conversation |
| 500 / no response | `Something went wrong` / network error | "Alan seems to be away. Try again." + retry button |

---

## Example React code (Week 9 lab style)
```jsx
import { useState, useEffect } from "react";

const API = "http://localhost:3001/api";

export default function ChatBox() {
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [options, setOptions] = useState([]);
  const [trust, setTrust] = useState(3);

  // Start a conversation when the chat opens
  useEffect(() => {
    const start = async () => {
      const response = await fetch(`${API}/conversation`, { method: "POST" });
      const data = await response.json();
      setConversationId(data.id);
      setMessages([{ sender: "turing", text: data.message.text }]);
      setOptions(data.message.responseOptions);
      setTrust(data.trust);
    };
    start();
  }, []);

  // Send the clicked option to the server (like handlePostRequest in the Week 9 lecture)
  const handleClick = async (option) => {
    setMessages((prev) => [...prev, { sender: "user", text: option.label }]);
    const response = await fetch(`${API}/conversation/${conversationId}/choice`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choiceId: option.id }),
    });
    const data = await response.json();
    if (!response.ok) {
      setMessages((prev) => [...prev, { sender: "turing", text: data.error }]);
      return;
    }
    setMessages((prev) => [...prev, { sender: "turing", text: data.message.text }]);
    setOptions(data.message.responseOptions);
    setTrust(data.trust);
  };

  return (
    <div className="chatbox">
      <p>Trust: {trust} / 10</p>
      {messages.map((m, i) => (
        <div key={i} className={m.sender}>
          <strong>{m.sender === "user" ? "You" : "Alan Turing"}:</strong> {m.text}
        </div>
      ))}
      {options.map((option) => (
        <button key={option.id} onClick={() => handleClick(option)} disabled={option.locked} title={option.hint}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
```
Ideas from the Week 9 lecture to add on top: a typing indicator before Turing's reply, online status polling `/api/health`, fade-in bubbles, scroll to the newest message, and a portrait that changes with `mood`.
