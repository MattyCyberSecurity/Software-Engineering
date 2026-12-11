# Architecture (v0.2 – DRAFT)

Follows the client/server structure from the Week 9 lab (`basic-chat`), extended for our conversation engine.

## Overview
```mermaid
flowchart LR
  subgraph Client["client/ – React (Vite)"]
    Pages["Pages (React Router)<br/>Home · ChatPage · About"]
    Chat["ChatBox (stateful)<br/>messages · trust · status"]
    Kids["Stateless children<br/>MessageBubble · ButtonMessage<br/>TrustMeter · TypingIndicator"]
    Pages --> Chat --> Kids
  end

  subgraph Server["server/ – Express"]
    Routes["server.js<br/>routes + checks"]
    Engine["engine.js<br/>pure functions"]
    Store["conversations Map<br/>(in memory)"]
    Data[("data/turing.json")]
    Static["public/images<br/>(express.static)"]
    Routes --> Engine --> Data
    Routes --> Store
  end

  Chat -- "fetch() JSON over HTTP" --> Routes
  Kids -- "img src" --> Static
```

## Responsibilities
| Part | Does | Doesn't |
|---|---|---|
| **ChatBox** (stateful parent) | Holds `messages`, `trust`, `serverStatus`; calls the API in `handlePostRequest` | Hold game rules |
| **Child components** (stateless) | Display props; pass clicks up via `handleClick` | Fetch or store data |
| **server.js routes** | Read `req.params` / `req.body`, check input, call the engine, `res.json` | Contain conversation logic |
| **engine.js** | Apply choices, change trust, check locks, choose endings | Know about Express (so it can be tested alone) |
| **turing.json** | All dialogue content | Contain code |

"The parent remembers, the child acts" (Week 5 lecture).

## Data flow: user picks an option
```mermaid
sequenceDiagram
  participant U as User
  participant C as ChatBox (React)
  participant S as server.js
  participant E as engine.js
  U->>C: clicks "How would you test that?"
  C->>C: add user bubble + typing indicator
  C->>S: POST /api/conversation/:id/choice {choiceId}
  S->>S: check choiceId (400 if bad), find conversation (404)
  S->>E: applyChoice(dialogue, conversation, choiceId)
  E-->>S: updated conversation, or "locked" error
  S-->>C: { message, trust }
  C->>C: remove typing indicator, add Turing's bubble, update trust
  C-->>U: new message + options
```

## Why this design
- **Same structure as the labs:** two folders, `server.js` with Express + cors, React with `useState` + `fetch`. It's familiar to the team and markers.
- **Engine separated from routes:** easier to test, and the routes stay short.
- **Rules on the server:** stops users from cheating by editing the browser (Week 3: "no one should be able to cheat").
- **Guided conversation with buttons:** lower cognitive load, and the bot "looks capable and intentional" (Week 9).
