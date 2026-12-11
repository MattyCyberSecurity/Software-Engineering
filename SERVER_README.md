# Server (Express API)

The backend for *Conversations with Alan Turing*. The React client sends the user's choice; the server works out Turing's reply from our own JSON dialogue and rules (no LLM).

## Run it
Needs **Node.js 20 or newer**.

```bash
cd server
npm install
npm start
```
The API runs at **http://localhost:3001**. Check http://localhost:3001/api/health shows `{"status":"ok"}`.

Then start the client in a second terminal (see the main README). The client must run on **http://localhost:5173** (Vite's default). If it uses another address, start the server with:
```bash
CLIENT_ORIGIN=http://localhost:5174 npm start
```

## Test it
```bash
cd server
npm test
```
This uses Node's built-in test runner (`node --test`), so nothing extra needs installing. GitHub Actions runs the same tests and `npm audit` on every pull request (`.github/workflows/server-tests.yml`).

| Test file | What it covers |
|---|---|
| `engine.test.js` | Conversation rules: trust, locked options, topic memory, endings (T-ENG) |
| `api.test.js` | Every route, plus bad requests and security checks (T-API, T-SEC) |
| `data.test.js` | The dialogue file is valid, and the validator catches mistakes (T-DATA) |

## Structure
```
server/
  server.js          Express app: routes, validation, error handling (Week 8/9 lab style)
  engine.js          Conversation rules as pure functions (no Express), with JSDoc
  data/turing.json   The dialogue: nodes, choices, trust effects, endings
  data/figure.json   Info for the About page: timeline, sources, content note
  public/images/     Portrait images, served with express.static
  *.test.js          Tests (npm test)
```

**How a choice is handled:** `POST /api/conversation/:id/choice` → `server.js` checks the request → `engine.js` applies the choice and checks it is allowed → `toBotMessage()` builds the reply, hiding anything the client shouldn't see → JSON back to the client.

## Settings
| Variable | Default | Meaning |
|---|---|---|
| `CLIENT_ORIGIN` | `http://localhost:5173` | The only website allowed to call the API from a browser (CORS) |

The port is fixed at `3001` in `server.js`, as in the labs. No secrets or API keys are needed.

## More detail
- [API contract](docs/api-contract.md): every route and error
- [API guide for the frontend](docs/api-guide.md): worked examples
- [Conversation data format](docs/conversation-data-format.md) and [flowchart](docs/conversation-flow.md)
- [Security threat table](docs/security.md)

## Editing the dialogue
Edit `server/data/turing.json`, then run `npm test`. If you break a link, leave a node unreachable or give a node more than 7 options, the validator says exactly where. The server also refuses to start until it's fixed.
