// Tests for the dialogue data and the validator (#17). Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import { validateData } from "./engine.js";

const data = JSON.parse(fs.readFileSync("./data/turing.json", "utf8"));

/** A tiny valid conversation to break on purpose in the tests below. */
function sample() {
  return {
    config: { startNode: "intro", endings: [{ node: "bye" }] },
    nodes: {
      intro: { id: "intro", type: "dialogue", choices: [{ id: "a", label: "Hello", next: "@ending" }] },
      bye: { id: "bye", type: "ending" },
    },
  };
}

test("T-DATA-01: turing.json has no problems", () => {
  assert.deepEqual(validateData(data), []);
});

test("T-DATA-02: a choice pointing to a missing node is reported", () => {
  const d = sample();
  d.nodes.intro.choices[0].next = "nowhere";
  assert.match(validateData(d).join(), /missing node "nowhere"/);
});

test("T-DATA-03: a node that can never be reached is reported", () => {
  const d = sample();
  d.nodes.lonely = { id: "lonely", type: "dialogue", choices: [{ id: "x", label: "Hi", next: "intro" }] };
  assert.match(validateData(d).join(), /"lonely" can never be reached/);
});

test("T-DATA-04: missing endings and repeated option ids are reported", () => {
  const d = sample();
  d.config.endings.push({ node: "gone" });
  d.nodes.intro.choices.push({ id: "a", label: "Again", next: "bye" });
  const problems = validateData(d).join();
  assert.match(problems, /Ending "gone" is missing/);
  assert.match(problems, /option id "a" twice/);
});

test("T-DATA-05: too many options, or none always open, is reported", () => {
  const d = sample();
  d.nodes.intro.choices = Array.from({ length: 8 }, (_, i) => ({
    id: `c${i}`, label: "Option", next: "bye", requires: { trustMin: 5 },
  }));
  const problems = validateData(d).join();
  assert.match(problems, /more than 7 options/);
  assert.match(problems, /could get stuck/);
});
