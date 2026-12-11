// Tests for the conversation engine. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import { startConversation, applyChoice, toBotMessage, clamp } from "./engine.js";

const data = JSON.parse(fs.readFileSync("./data/turing.json", "utf8"));

/** Apply several choices in a row and return the final state. */
function play(choiceIds) {
  let state = startConversation(data);
  for (const id of choiceIds) {
    const result = applyChoice(data, state, id);
    assert.equal(result.error, undefined, `choice "${id}" failed: ${result.error}`);
    state = result.state;
  }
  return state;
}

test("T-ENG-01: starts at the intro with starting trust", () => {
  const state = startConversation(data);
  assert.equal(state.nodeId, "intro");
  assert.equal(state.trust, 3);
  assert.equal(toBotMessage(data, state).responseOptions.length, 3);
});

test("T-ENG-02: a choice moves to the next node", () => {
  assert.equal(play(["polite"]).nodeId, "machine_room");
});

test("T-ENG-03: choices change trust, kept between 0 and 10", () => {
  assert.equal(play(["polite"]).trust, 4);
  assert.equal(play(["messy"]).trust, 2);
  assert.equal(clamp(12, 0, 10), 10);
  assert.equal(clamp(-3, 0, 10), 0);
});

test("T-ENG-04: locked options are shown as locked and rejected", () => {
  const state = play(["polite", "else"]); // hub with trust 4
  const war = toBotMessage(data, state).responseOptions.find((o) => o.id === "hub_war");
  assert.equal(war.locked, true);
  assert.deepEqual(applyChoice(data, state, "hub_war"), { error: "That option is locked" });
});

test("T-ENG-05: remembers topics and changes what Turing says", () => {
  const state = play(["polite", "how_know", "think_too"]);
  assert.ok(state.topics.includes("turing_machine"));
  assert.match(toBotMessage(data, state).text, /universal machine/);
});

test("'once' options disappear after they are used", () => {
  const state = play(["polite", "else", "hub_chess", "sulk"]);
  const ids = toBotMessage(data, state).responseOptions.map((o) => o.id);
  assert.ok(!ids.includes("hub_chess"));
});

test("unknown options are rejected", () => {
  const state = startConversation(data);
  assert.deepEqual(applyChoice(data, state, "nonsense"), { error: "That option isn't available" });
});

test("T-ENG-09: low trust leads to the cold ending", () => {
  const state = play(["messy", "passing", "hub_leave"]); // trust 2
  assert.equal(state.nodeId, "ending_cold");
  assert.equal(state.ended, true);
});

test("T-ENG-10: the reverse Turing Test needs trust 8, his machine, the Imitation Game and the puzzle (#49)", () => {
  const state = play([
    "polite", "how_know", "think_too", "how_test", "are_you", "ha", // machine + Imitation Game
    "hub_puzzle", "hello", "back_chat", // solve the puzzle
    "hub_leave",
  ]);
  assert.equal(state.nodeId, "ending_reverse_test");
});

test("T-ENG-11: high trust alone no longer gives the reverse Turing Test (#49)", () => {
  // This path reached the special ending before the balance fix
  assert.equal(play(["polite", "can_think", "how_test", "are_you", "ha", "hub_leave"]).nodeId, "ending_polite");
  // Talking about his personal life (Cambridge) as well makes him a friend
  const friend = play(["polite", "can_think", "how_test", "are_you", "ha", "hub_cambridge", "back", "hub_leave"]);
  assert.equal(friend.nodeId, "ending_friend");
});

test("no choices are accepted after an ending", () => {
  const state = play(["messy", "passing", "hub_leave"]);
  assert.deepEqual(applyChoice(data, state, "anything"), { error: "The conversation has ended" });
});
