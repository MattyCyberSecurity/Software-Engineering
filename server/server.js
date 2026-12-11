/**
 * Express server for the Alan Turing conversational experience.
 * Set up the same way as the Week 9 lab: cors + express.json, port 3001.
 * @module server
 */
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ----------------------------------------------------
// GET /api/health
// Lets the client check the server is online
// ----------------------------------------------------
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Turing API running at http://localhost:${PORT}`);
});
