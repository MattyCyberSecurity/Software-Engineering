import { test } from "node:test";
import assert from "node:assert/strict";
import { chatReducer, initialState } from "./chatReducer.js";

const hello = {
  text: "Oh! I didn't hear you come in.",
  mood: "guarded",
  type: "dialogue",
  responseOptions: [{ id: "polite", label: "Good afternoon, Dr Turing." }],
};
const ending = {
  text: "Goodbye.",
  mood: "neutral",
  type: "ending",
  ending: { title: "A Polite Goodbye", summary: "A pleasant chat." },
  responseOptions: [],
};

test("START clears everything and begins loading", () => {
  const next = chatReducer({ ...initialState, error: "old", trust: 7 }, { type: "START" });
  assert.equal(next.loading, true);
  assert.equal(next.error, null);
  assert.equal(next.trust, 0);
});

test("STARTED stores the id, first message, options and trust", () => {
  const next = chatReducer(initialState, { type: "STARTED", id: "abc", message: hello, trust: 3 });
  assert.equal(next.conversationId, "abc");
  assert.equal(next.messages.length, 1);
  assert.equal(next.messages[0].sender, "turing");
  assert.equal(next.options.length, 1);
  assert.equal(next.trust, 3);
  assert.equal(next.ending, null);
});

test("CHOOSE adds the user's choice and starts loading", () => {
  const started = chatReducer(initialState, { type: "STARTED", id: "abc", message: hello, trust: 3 });
  const next = chatReducer(started, { type: "CHOOSE", label: "Good afternoon" });
  assert.equal(next.messages.at(-1).sender, "user");
  assert.equal(next.messages.at(-1).text, "Good afternoon");
  assert.equal(next.loading, true);
});

test("REPLY adds Alan's message, new options and trust, and stops loading", () => {
  let state = chatReducer(initialState, { type: "STARTED", id: "abc", message: hello, trust: 3 });
  state = chatReducer(state, { type: "CHOOSE", label: "Hi" });
  const next = chatReducer(state, { type: "REPLY", message: { ...hello, text: "Do come in." }, trust: 4 });
  assert.equal(next.messages.length, 3);
  assert.equal(next.messages.at(-1).text, "Do come in.");
  assert.equal(next.trust, 4);
  assert.equal(next.loading, false);
});

test("REPLY with an ending message sets the ending", () => {
  const next = chatReducer(initialState, { type: "REPLY", message: ending, trust: 5 });
  assert.deepEqual(next.ending, ending.ending);
});

test("FAILURE takes back the user's message so they can try again", () => {
  let state = chatReducer(initialState, { type: "STARTED", id: "abc", message: hello, trust: 3 });
  state = chatReducer(state, { type: "CHOOSE", label: "Hi" });
  const next = chatReducer(state, { type: "FAILURE", message: "Alan seems to be away." });
  assert.equal(next.messages.length, 1);
  assert.equal(next.error, "Alan seems to be away.");
  assert.equal(next.loading, false);
  assert.equal(next.options.length, 1, "options stay so the user can choose again");
});

test("FAILURE with expired:true flags a lost conversation", () => {
  const next = chatReducer(initialState, { type: "FAILURE", message: "Conversation not found", expired: true });
  assert.equal(next.expired, true);
});

test("RESUMED rebuilds the transcript from the server history", () => {
  const history = [
    { sender: "turing", text: "Hello." },
    { sender: "user", text: "Hi" },
    { sender: "turing", text: "Do come in." },
  ];
  const next = chatReducer(initialState, { type: "RESUMED", id: "abc", message: hello, trust: 4, history });
  assert.equal(next.messages.length, 3);
  assert.equal(next.messages.at(-1).mood, "guarded");
  assert.equal(next.conversationId, "abc");
});

test("RESET returns to the initial state", () => {
  const started = chatReducer(initialState, { type: "STARTED", id: "abc", message: hello, trust: 3 });
  assert.deepEqual(chatReducer(started, { type: "RESET" }), initialState);
});

test("the reducer never changes the old state object", () => {
  const started = chatReducer(initialState, { type: "STARTED", id: "abc", message: hello, trust: 3 });
  const snapshot = JSON.stringify(started);
  chatReducer(started, { type: "CHOOSE", label: "Hi" });
  assert.equal(JSON.stringify(started), snapshot);
});

test("unknown actions leave the state unchanged", () => {
  assert.equal(chatReducer(initialState, { type: "NOPE" }), initialState);
});
