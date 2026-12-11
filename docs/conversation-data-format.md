# Conversation Data Format (v1.0)

> The dialogue lives in `server/data/turing.json`. This page describes the format **as the engine actually uses it** (`server/engine.js`). The flow is drawn in [conversation-flow.md](conversation-flow.md).
> Changed from the v0.1 draft:
> - the puzzle is ordinary dialogue with buttons, with no `puzzle` node type or typed answers (#10)
> - requirements use `topics`, not `discussed_…` flags
> - the validator caps options at 7

## File structure
```json
{
  "meta": { "figure": "Alan Turing", "setting": "Computing Machine Laboratory, University of Manchester, 1950", "version": "0.2" },
  "config": {
    "startNode": "intro",
    "trust": { "start": 3, "min": 0, "max": 10 },
    "endings": [
      { "node": "ending_reverse_test", "requires": { "trustMin": 8, "topics": ["imitation_game", "turing_machine"], "flags": ["solved_puzzle"] } },
      { "node": "ending_friend", "requires": { "trustMin": 7, "topics": ["cambridge"] } },
      { "node": "ending_polite", "requires": { "trustMin": 4 } },
      { "node": "ending_cold" }
    ]
  },
  "nodes": { "intro": { }, "machine_room": { } }
}
```

## Node
| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | ✔ | Unique; must match its key in `nodes` |
| `type` | `"dialogue"` \| `"ending"` | ✔ | An ending finishes the conversation |
| `speaker` | `"turing"` | ✔ | Who is speaking |
| `text` | string | ✔ | What Turing says |
| `textIf` | `{ requires, text }[]` | | Alternative text; the first one whose `requires` is met is used (topic memory) |
| `mood` | string | ✔ | `neutral`, `curious`, `guarded`, `delighted`, `amused` or `wistful`; sent to the client for the portrait |
| `topic` | string | | Added to the state's `topics` when the node is visited |
| `choices` | Choice[] | ✔ for dialogue | **At most 7** (Miller's law); at least one with no `requires` |
| `ending` | `{ title, summary }` | ✔ for ending | Shown on the ending screen; the summary hints at other endings |

## Choice
| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | ✔ | Unique within the node; this is the `choiceId` the client sends |
| `label` | string | ✔ | Button text (what the user says) |
| `next` | string | ✔ | Next node id, or `"@ending"` to let the engine pick the ending |
| `effects` | `{ trust?: number, setFlags?: string[] }` | | Applied when chosen; trust is kept within 0–10 |
| `requires` | `{ trustMin?: number, flags?: string[], topics?: string[] }` | | Locked unless **all** conditions are met |
| `lockedHint` | string | | Shown on a locked button |
| `once` | boolean | | Hidden after it has been picked once (used in the hub) |

## Example
```json
"hub": {
  "id": "hub",
  "type": "dialogue",
  "speaker": "turing",
  "mood": "neutral",
  "text": "Well then. What else shall we talk about?",
  "textIf": [{ "requires": { "trustMin": 7 }, "text": "I must say, I'm rather enjoying this. What next?" }],
  "choices": [
    { "id": "hub_puzzle", "label": "Have you got a puzzle for me?", "next": "puzzle", "once": true },
    { "id": "hub_war", "label": "What did you do in the war?", "next": "war_secret", "once": true,
      "requires": { "trustMin": 6 }, "lockedHint": "He goes rather quiet. Perhaps build more trust first." },
    { "id": "hub_leave", "label": "I should let you get back to work.", "next": "@ending" }
  ]
}
```

## The puzzle (as buttons)
The cipher puzzle is three nodes:
- `puzzle`: decode *KHOOR*
- `puzzle_wrong`: retry or give up
- `puzzle_right`: the answer was correct

The correct buttons set the flag `solved_puzzle`. Only `{ id, label }` is sent to the client, so the browser can't see which answer is correct (`docs/security.md`, threat 8).

## Ending selection (`"@ending"`)
The engine checks `config.endings` **in order** and uses the first one whose `requires` is met. The last ending has no requirements, so there is always a fallback. The rules were balanced by measuring 10,000 random playthroughs (#49).

## Conversation state (kept on the server, never trusted from the client)
```json
{ "nodeId": "hub", "trust": 6, "flags": ["solved_puzzle"],
  "topics": ["manchester_computer", "turing_machine", "puzzle"],
  "chosen": ["intro:polite", "hub:hub_puzzle"], "ended": false }
```
`server.js` also keeps a `history` list for each conversation, so it can be resumed (`GET /api/conversation/:id`).

## Validation rules (`validateData()`, run at server startup and in `data.test.js`)
1. `config.startNode` exists, and every ending in `config.endings` exists and has `type: "ending"`.
2. Every node's `id` matches its key.
3. Every `next` points to an existing node or is `"@ending"`.
4. Every node can be reached from the start.
5. Option ids are unique within a node.
6. Every dialogue node has an option with no `requires`, so nobody gets stuck.
7. No node has more than 7 options.

## Topics in use
- His machine and work: `manchester_computer`, `turing_machine`, `programming`, `music`, `morphogenesis`
- Thinking machines: `can_machines_think`, `imitation_game`, `objections`, `consciousness`, `godel`, `learning`
- His life: `cambridge`, `school`, `morcom`, `running`, `princeton`, `bicycle`
- Other: `chess`, `puzzle`, `bletchley`
