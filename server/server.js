/**
 * Express server for the Alan Turing conversational experience.
 * Set up the same way as the Week 9 lab: cors + express.json, port 3001.
 * Routes follow docs/api-contract.md; conversation rules live in engine.js.
 * @module server
 */
import express from "express";
import cors from "cors";
import fs from "fs";
import crypto from "crypto";
import { startConversation, applyChoice, toBotMessage, validateData } from "./engine.js";

const app = express();
const PORT = 3001;

// Only the React app (Vite dev server) may call this API from a browser (#3)
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: "10kb" })); // reject very large request bodies (#50)
app.use(express.static("public")); // serves images, e.g. /images/turing-placeholder.svg (Week 9)

// Load the dialogue and figure info from disk (Week 8 lab pattern)
const dialogue = JSON.parse(fs.readFileSync("./data/turing.json", "utf8"));
const figure = JSON.parse(fs.readFileSync("./data/figure.json", "utf8"));

// Stop straight away if the dialogue file has mistakes, rather than failing mid-conversation (#17)
const problems = validateData(dialogue);
if (problems.length > 0) {
  console.error("turing.json has problems:\n- " + problems.join("\n- "));
  process.exit(1);
}

// Conversations in memory: id -> { state, history, lastActive }
const conversations = new Map();

/**
 * Limits that stop the in-memory Map growing forever (threat table in docs/security.md).
 * Exported so the tests can use small values.
 * @type {{max: number, ttlMs: number}}
 */
export const limits = { max: 1000, ttlMs: 60 * 60 * 1000 }; // 1000 conversations, 1 hour idle

/**
 * Delete conversations that have been idle for longer than the time limit.
 * @returns {number} how many were removed
 */
export function pruneExpired() {
  const cutoff = Date.now() - limits.ttlMs;
  let removed = 0;
  for (const [id, convo] of conversations) {
    if (convo.lastActive < cutoff) {
      conversations.delete(id);
      removed++;
    }
  }
  return removed;
}

// ----------------------------------------------------
// GET /api/health
// Lets the client check the server is online
// ----------------------------------------------------
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// ----------------------------------------------------
// GET /api/figure
// Info about Alan Turing for the Home and About pages
// ----------------------------------------------------
app.get("/api/figure", (req, res) => {
  res.json(figure);
});

// ----------------------------------------------------
// POST /api/conversation
// Start a new conversation with Turing
// ----------------------------------------------------
app.post("/api/conversation", (req, res) => {
  pruneExpired();
  if (conversations.size >= limits.max) {
    return res.status(503).json({ error: "The server is busy, please try again later" });
  }
  const id = crypto.randomUUID();
  const state = startConversation(dialogue);
  const message = toBotMessage(dialogue, state);
  conversations.set(id, { state, history: [{ sender: "turing", text: message.text }], lastActive: Date.now() });
  res.status(201).json({ id, message, trust: state.trust });
});

// ----------------------------------------------------
// GET /api/conversation/:id
// Resume a conversation (e.g. after a page refresh)
// ----------------------------------------------------
app.get("/api/conversation/:id", (req, res) => {
  const convo = conversations.get(req.params.id);
  if (!convo) {
    return res.status(404).json({ error: "Conversation not found" });
  }
  res.json({ message: toBotMessage(dialogue, convo.state), trust: convo.state.trust, history: convo.history });
});

// ----------------------------------------------------
// POST /api/conversation/:id/choice
// Apply the user's choice and return Turing's reply
// ----------------------------------------------------
app.post("/api/conversation/:id/choice", (req, res) => {
  const convo = conversations.get(req.params.id);
  if (!convo) {
    return res.status(404).json({ error: "Conversation not found" });
  }
  // req.body is undefined when no JSON is sent, so fall back to {} (#50)
  const { choiceId } = req.body || {};
  if (typeof choiceId !== "string" || choiceId.length === 0 || choiceId.length > 50) {
    return res.status(400).json({ error: "choiceId must be text of 1-50 characters" });
  }
  const label = toBotMessage(dialogue, convo.state).responseOptions.find((o) => o.id === choiceId)?.label;

  const result = applyChoice(dialogue, convo.state, choiceId);
  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  const message = toBotMessage(dialogue, result.state);
  convo.state = result.state;
  convo.lastActive = Date.now();
  convo.history.push({ sender: "user", text: label }, { sender: "turing", text: message.text });
  res.json({ message, trust: result.state.trust });
});

// ----------------------------------------------------
// DELETE /api/conversation/:id
// End a conversation
// ----------------------------------------------------
app.delete("/api/conversation/:id", (req, res) => {
  if (!conversations.delete(req.params.id)) {
    return res.status(404).json({ error: "Conversation not found" });
  }
  res.json({ status: "deleted" });
});

// ----------------------------------------------------
// Unknown routes: reply with JSON, not an HTML page (#50)
// ----------------------------------------------------
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// ----------------------------------------------------
// Error handler: always JSON, never a stack trace (#50)
// Express calls this when something throws, e.g. broken JSON
// ----------------------------------------------------
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body must be valid JSON" });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: "Request body is too large" });
  }
  console.error(err); // details stay in the server terminal only
  res.status(500).json({ error: "Something went wrong" });
});

// Start the server (tests import the app and start it themselves)
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Turing API running at http://localhost:${PORT}`);
  });
}

export default app;
