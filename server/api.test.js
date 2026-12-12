// API tests: start the real Express app on a spare port and send requests with fetch.
// Run with: npm test
process.env.NODE_ENV = "test";
import { test, before, after } from "node:test";
import assert from "node:assert/strict";

const { default: app, limits, pruneExpired } = await import("./server.js");
let server;
let base;

before(() => {
  server = app.listen(0); // port 0 = any free port
  base = `http://localhost:${server.address().port}/api`;
});
after(() => server.close());

/** Send a POST with a JSON body and return { status, body }. */
async function post(path, body) {
  const response = await fetch(base + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}

/** Start a conversation and return its id. */
async function start() {
  return (await post("/conversation", {})).body.id;
}

test("T-API-00: health check", async () => {
  const response = await fetch(base + "/health");
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("T-API-01: starting a conversation returns Turing's opening line", async () => {
  const { status, body } = await post("/conversation", {});
  assert.equal(status, 201);
  assert.ok(body.id);
  assert.match(body.message.text, /Alan Turing/);
  assert.equal(body.trust, 3);
});

test("T-API-02: a choice returns the next message and new trust", async () => {
  const id = await start();
  const { status, body } = await post(`/conversation/${id}/choice`, { choiceId: "polite" });
  assert.equal(status, 200);
  assert.equal(body.trust, 4);
  assert.match(body.message.text, /Manchester machine/);
});

test("T-API-04 / T-SEC-04: a locked option cannot be chosen by calling the API directly", async () => {
  const id = await start();
  await post(`/conversation/${id}/choice`, { choiceId: "polite" });
  await post(`/conversation/${id}/choice`, { choiceId: "else" }); // now at the hub, trust 4
  const { status, body } = await post(`/conversation/${id}/choice`, { choiceId: "hub_war" });
  assert.equal(status, 400);
  assert.equal(body.error, "That option is locked");
});

test("T-API-05: a conversation can be resumed with its history", async () => {
  const id = await start();
  await post(`/conversation/${id}/choice`, { choiceId: "polite" });
  const body = await (await fetch(`${base}/conversation/${id}`)).json();
  assert.equal(body.history.length, 3); // Turing, user, Turing
  assert.equal(body.history[1].sender, "user");
});

test("T-API-06: deleting a conversation, then it is gone", async () => {
  const id = await start();
  assert.equal((await fetch(`${base}/conversation/${id}`, { method: "DELETE" })).status, 200);
  assert.equal((await fetch(`${base}/conversation/${id}`)).status, 404);
});

test("unknown conversation id returns 404 JSON", async () => {
  const { status, body } = await post("/conversation/not-real/choice", { choiceId: "polite" });
  assert.equal(status, 404);
  assert.equal(body.error, "Conversation not found");
});

test("figure info includes a timeline and sources", async () => {
  const body = await (await fetch(base + "/figure")).json();
  assert.equal(body.name, "Alan Turing");
  assert.ok(body.timeline.length > 5);
  assert.ok(body.sources.length > 0);
});

test("the portrait image is served from public/", async () => {
  const body = await (await fetch(base + "/figure")).json();
  const image = await fetch(base.replace("/api", "") + body.portrait);
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type"), /svg/);
});

// ---- Bad requests found in #50 ----

test("T-SEC-01: missing body returns 400 JSON, not a crash", async () => {
  const id = await start();
  const response = await fetch(`${base}/conversation/${id}/choice`, { method: "POST" });
  assert.equal(response.status, 400);
  assert.ok((await response.json()).error);
});

test("T-SEC-02: broken JSON returns 400 JSON without a stack trace", async () => {
  const id = await start();
  const { status, body } = await post(`/conversation/${id}/choice`, "{oops");
  assert.equal(status, 400);
  assert.equal(body.error, "Request body must be valid JSON");
});

test("T-SEC-03: choiceId must be short text", async () => {
  const id = await start();
  assert.equal((await post(`/conversation/${id}/choice`, { choiceId: 42 })).status, 400);
  assert.equal((await post(`/conversation/${id}/choice`, { choiceId: "x".repeat(51) })).status, 400);
});

test("T-SEC-05: request bodies over 10kb are rejected", async () => {
  const id = await start();
  const { status } = await post(`/conversation/${id}/choice`, { choiceId: "x".repeat(20000) });
  assert.equal(status, 413);
});

test("unknown routes return 404 JSON", async () => {
  const response = await fetch(base + "/nothing");
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Not found" });
});

test("T-SEC-06: CORS only allows the React app's origin", async () => {
  const allowed = await fetch(base + "/health", { headers: { Origin: "http://localhost:5173" } });
  assert.equal(allowed.headers.get("access-control-allow-origin"), "http://localhost:5173");
  const other = await fetch(base + "/health", { headers: { Origin: "http://evil.example" } });
  assert.notEqual(other.headers.get("access-control-allow-origin"), "http://evil.example");
});

test("T-SEC-07: the server refuses new conversations when full", async () => {
  const original = limits.max;
  limits.max = 0;
  const { status, body } = await post("/conversation", {});
  limits.max = original;
  assert.equal(status, 503);
  assert.ok(body.error);
});

test("T-SEC-08: idle conversations expire", async () => {
  const id = await start();
  const original = limits.ttlMs;
  limits.ttlMs = -1; // everything counts as idle
  const removed = pruneExpired();
  limits.ttlMs = original;
  assert.ok(removed >= 1);
  const response = await fetch(`${base}/conversation/${id}`);
  assert.equal(response.status, 404);
});
