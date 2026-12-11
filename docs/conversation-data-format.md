# Conversation Data Format (v0.1 – DRAFT)

> Owned by Matty (engine), with Member 4 (content). The dialogue lives in `server/data/turing.json`.
> Member 4 writes dialogue in a shared doc/spreadsheet; Matty converts it to this format.

## File structure
```json
{
  "meta": { "figure": "Alan Turing", "setting": "Manchester, 1950", "version": "0.1" },
  "config": { "startNode": "intro", "trust": { "start": 3, "min": 0, "max": 10 } },
  "nodes": {
    "intro": { ... },
    "turing_test_intro": { ... }
  }
}
```

## Node
| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | ✔ | Unique; must match its key in `nodes` |
| `type` | `"dialogue"` \| `"puzzle"` \| `"ending"` | ✔ | How the engine and UI treat it |
| `speaker` | `"turing"` \| `"narrator"` | ✔ | Who is speaking |
| `text` | string | ✔ | What is said |
| `textIf` | array | | Alternative text when conditions are met (e.g. refer back to a topic) |
| `mood` | string | | `neutral`, `curious`, `guarded`, `delighted`, `amused`, `wistful` |
| `topic` | string | | Topic ID, added to `topicsDiscussed` when the node is visited |
| `choices` | Choice[] | ✔ for dialogue | 2–4 recommended |
| `puzzle` | Puzzle | ✔ for puzzle | See below |
| `ending` | `{ title, summary }` | ✔ for ending | See below |

## Choice
| Field | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | ✔ | Unique within the node |
| `label` | string | ✔ | Button text (what the user says) |
| `next` | string | ✔ | ID of the next node, or `"@ending"` to let the engine pick the ending |
| `effects` | `{ trust?: number, setFlags?: string[] }` | | Changes applied when chosen |
| `requires` | `{ trustMin?: number, flags?: string[], notFlags?: string[] }` | | Choice is locked unless all conditions are met |
| `lockedHint` | string | | Shown when the choice is locked |
| `once` | boolean | | Hide after the user has picked it once |

## Puzzle
```json
"puzzle": {
  "prompt": "Decode this: KHOOR",
  "answers": ["hello"],
  "hint": "Each letter has been shifted forward by three.",
  "onCorrect": { "next": "puzzle_solved", "effects": { "trust": 2, "setFlags": ["solved_cipher"] } },
  "onSkip":    { "next": "puzzle_skipped" },
  "maxAttempts": 3
}
```
Answers are compared trimmed and case-insensitively, and are **never sent to the client**.

## Ending selection (`"@ending"`)
The engine checks `config.endings` in order and uses the first match:
```json
"endings": [
  { "node": "ending_reverse_test", "requires": { "trustMin": 7, "flags": ["discussed_imitation_game"] } },
  { "node": "ending_friend",       "requires": { "trustMin": 6 } },
  { "node": "ending_polite",       "requires": { "trustMin": 3 } },
  { "node": "ending_cold" }
]
```

## Full example
```json
"turing_test_intro": {
  "id": "turing_test_intro",
  "type": "dialogue",
  "speaker": "turing",
  "mood": "curious",
  "topic": "imitation_game",
  "text": "I've been pondering a question: can machines think? Rather a silly question, really. Better to ask whether a machine could fool you.",
  "textIf": [
    { "requires": { "flags": ["discussed_turing_machine"] },
      "text": "You'll remember my universal machine. Well, I've been wondering whether such a machine could think." }
  ],
  "choices": [
    { "id": "how_test", "label": "How would you test that?", "next": "imitation_game",
      "effects": { "trust": 1, "setFlags": ["discussed_imitation_game"] } },
    { "id": "absurd", "label": "Machines can't think. That's absurd.", "next": "turing_rebuttal",
      "effects": { "trust": -1 } },
    { "id": "war", "label": "What did you do in the war?", "next": "war_secret",
      "requires": { "trustMin": 6 }, "lockedHint": "He seems guarded. Build more trust first." }
  ]
}
```

## Conversation state (server-side, per session)
```json
{ "currentNode": "turing_test_intro", "trust": 4, "flags": ["discussed_turing_machine"],
  "topicsDiscussed": ["early_life", "turing_machine"], "chosen": ["intro:hello"],
  "history": [ { "speaker": "user", "text": "Hello" } ], "puzzleAttempts": 0, "ended": false }
```

## Validation rules (enforced by `validateData()` at startup and in tests)
1. `config.startNode` exists.
2. Every `next` / `onCorrect.next` / `onSkip.next` / ending `node` points to an existing node (or is `"@ending"`).
3. Every node is reachable from `startNode`.
4. Choice IDs are unique within each node.
5. Every dialogue node has at least one choice that is always available, so the user can never be soft-locked.
6. At least one ending has no requirements (a fallback).

## Topics (proposed)
`early_life`, `morcom`, `turing_machine`, `bletchley` (locked), `ace_computer`, `manchester_mark1`, `imitation_game`, `chess`, `running`, `morphogenesis`
