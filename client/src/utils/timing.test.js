import { test } from "node:test";
import assert from "node:assert/strict";
import { typingDelay, pause } from "./timing.js";

test("typingDelay is never shorter than 500 ms", () => {
  assert.equal(typingDelay(""), 500);
});

test("typingDelay is never longer than 1600 ms", () => {
  assert.equal(typingDelay("x".repeat(5000)), 1600);
});

test("typingDelay grows with the length of the reply", () => {
  assert.ok(typingDelay("x".repeat(80)) < typingDelay("x".repeat(120)));
});

test("pause resolves immediately for zero or negative time", async () => {
  await pause(0);
  await pause(-50);
});
