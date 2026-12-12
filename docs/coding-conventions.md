# Coding Conventions (based on our SE lectures and labs)

> We follow the patterns taught in the unit (Weeks 3–9 lectures and labs), so our code is recognisable, small and easy to explain. Where we go **beyond** the labs (testing, security), we keep it minimal and justify it in `decisions.md`.
>
> **Rule of thumb: if a lab already shows a way to do it, do it that way.**

---

## 1. Project setup (Week 9 lab)
- Two folders: `server/` and `client/`. Run **two terminals**: `node server.js` and `npm run dev`.
- `server/package.json` has `"type": "module"`, so we use `import ... from`, never `require`.
- Server dependencies: `express`, `cors`. Server port: **3001**.
- Client: created with `npm create vite@latest client` (React + JavaScript, **no TypeScript**, as in the lectures).
- Client routing: `react-router` (Week 7 lab).

```
server/
  server.js          ← app setup + routes (Week 8/9 style)
  engine.js          ← our conversation logic (pure functions)
  data/turing.json   ← dialogue content
  public/images/     ← portraits etc., served with express.static (Week 9)
client/src/
  main.jsx  App.jsx  Navbar.jsx
  pages/      Home.jsx  ChatPage.jsx  About.jsx
  components/ ChatBox.jsx  MessageBubble.jsx  ButtonMessage.jsx  TrustMeter.jsx  TypingIndicator.jsx
```

---

## 2. Express (Week 8 lecture, Week 8 + 9 labs)
**Setup: exactly as in the labs**
```js
import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Load JSON data from disk (Week 8 lab)
const dialogue = JSON.parse(fs.readFileSync("./data/turing.json", "utf8"));

app.listen(3001, () => {
  console.log("Turing API running at http://localhost:3001");
});
```

**Routes**
- Paths start with `/api/...`. Use the verbs as taught: GET = read, POST = create or send, DELETE = remove.
- Handlers are arrow functions `(req, res) => { ... }`.
- Read input from `req.body`, `req.params` and `req.query`, using destructuring: `const { choiceId } = req.body;`
- Return JSON with `res.json(...)`. Errors use `res.status(...).json({ error: "message" })` and `return` straight away (album lab pattern):
```js
app.get("/api/albums/:id", (req, res) => {
  const album = albums.find((a) => a.id == req.params.id);
  if (!album) {
    return res.status(404).json({ error: "Album not found" });
  }
  res.json(album);
});
```
- Comment block above each route, in the lab style:
```js
// ----------------------------------------------------
// POST /api/conversation/:id/choice
// Apply the user's choice and return Turing's next line
// ----------------------------------------------------
```
- **Health route** for the online-status indicator (Week 9 lecture): `GET /api/health` → `{ status: "ok" }`.

**Bot response shape: reuse the Week 9 lecture structure**
```json
{ "text": "...", "media": "/images/turing_curious.jpg", "media_type": "image", "responseOptions": ["...", "..."] }
```
We extend it with our own fields (`mood`, `trust`, `locked`) rather than inventing a new format.

---

## 3. React (Weeks 3–5, 7 and 9)
- **Functional components only**, one per file, `export default function Name() {}`. Files are `PascalCase.jsx`.
- **Destructure props** in the parameter: `function MessageBubble({ sender, text }) { ... }` (Week 4 lab).
- **State:** `useState`. **Stateful parent, stateless children.** "The parent remembers, the child acts" (Week 5). Data flows down as props; events flow up through handler props such as `handleClick`.
- **Updating arrays:** use the spread operator with the updater form, as in the Week 9 lab:
  `setMessages((prev) => [...prev, { sender: "user", text }]);`
- **Lists:** `.map()` with a `key` (Weeks 5 and 7).
- **Conditional rendering:** ternary `{on ? "ON" : "OFF"}` or `&&` (Week 4).
- **JSX rules:** `className`, not `class`; self-closing tags `<img />` (Week 3).
- **Fetching:** `async` / `await` + `fetch`, with `headers: { "Content-Type": "application/json" }` and `JSON.stringify` (Week 9 lab). Put the POST in its own function, such as `handlePostRequest(text)`, so both buttons and the input box can call it (Week 9 lecture, quick replies).
- **Side effects:** `useEffect` for the server status check, with a cleanup `return () => clearInterval(...)` (Week 9 lecture).
- **Routing:** `BrowserRouter` in `main.jsx`, `Routes`/`Route` in `App.jsx`, `Link` in the `Navbar` (Week 7 lab).
- **Styling:** a plain CSS file per component or `App.css`, imported in the component (Week 5). Use inline styles only for one-offs.

**Microinteractions from the Week 9 lecture, which we will reuse:**
- Typing indicator (add a temporary "Alan is typing…" message, then replace it)
- Online/offline server status (`useEffect` + `/api/health`)
- Quick reply buttons (`ButtonMessage` with `responseOptions`)
- Fade-in bubbles and smooth scroll to the newest message
- Images served from `server/public` via `express.static`

---

## 4. Conversation design (Week 9 lecture)
- We use a **guided** conversation (buttons or quick replies), not "type anything". This gives lower cognitive load, predictable responses, and the system "looks capable and intentional". The cipher puzzle also uses buttons, so there is no free-text input.
- Meet chatbot **mental models**: message bubbles, clear turn-taking, a typing indicator, remembering context (topics already discussed), consistent persona.
- **Persona is part of the interface:** 1950s colour, typography and tone must all match Turing.
- Plan the **conversational flow**: how it starts, how the user knows what to ask, how to change direction, what happens on unexpected input, and how it ends.

## 5. Requirements and process language (Weeks 3 and 5)
- **shall** = mandatory, **should** = recommended, **may** = optional, **will** = a statement of fact. MoSCoW priority must match the wording.
- A good requirement is **atomic** (no "and"/"or"), **verifiable**, **traceable**, **consistent** and **clear**.
- Use user stories in the form "As a … I want … so that …", each with acceptance criteria. Add personas and a user journey map.
- Estimate effort with story points (1, 2, 3, 5, 8) or T-shirt sizes.
- Git workflow: **clone → edit → commit → push → pull**. Use `feature/...` branches, PRs with code review, Issues, and a board with **To Do → In Progress → Done** columns.
- Make small, meaningful commit messages, e.g. `git commit -m "Added trust meter component"`.

## 6. Beyond the labs (keep minimal, justify in decisions.md)
| Topic | What we add | Why |
|---|---|---|
| Comments | JSDoc `/** ... */` on significant functions and components, plus lab-style route comment blocks | Rubric (High First) |
| Validation | Small hand-written checks in the route (type, length, exists?), not a library | Security and robustness; keeps code short |
| Security | `express.json({ limit: "10kb" })`, CORS limited to the client URL, simple rate limit | Rubric: security |
| Testing | A few focused tests for the engine and the API | Rubric: systematic testing |

## 7. Trial and error (honest evidence)
- Build the **simplest working version first**, in the lab style.
- When a test, user or teammate finds a problem → open an issue labelled `bug` or `trial-and-error` → fix it in its own PR → add a test.
- Record experiments in `experiments/` (label `spike`) and short entries in `docs/dev-log.md`.
- Keep screenshots of real errors (CORS errors, crashes, failing tests). They are evidence.
