# Conversation Flow

How a conversation with Turing moves from the introduction to one of four endings. The diagrams are drawn by GitHub from the [Mermaid](https://mermaid.js.org/) text below; the data itself is `server/data/turing.json` (39 nodes, checked by `validateData()`, #17). The figures below were drawn when it had 36; the three later nodes (`cipher_machines`, `enigma_hypothetical`, `enigma_weakness`) add the optional codes and Enigma branch.

## Figure 1: Overview

Every conversation starts at the introduction and returns to a **hub**, where the user picks the next topic. Each hub topic can only be picked once, so the conversation always moves forward. Leaving from the hub lets the engine choose the ending from what happened.

```mermaid
flowchart TD
  intro([Intro: Turing at the Manchester machine]) -->|polite +1| machine
  intro -->|rude -1| messy[A bad start]
  intro -->|"'electronic brain'?"| think
  messy --> hub

  subgraph machine [His machine]
    direction TB
    m1[Machine room] --> m2[Universal machine]
    m1 --> m3[Programming and the hooter]
    m1 --> m4[Biology: patterns and fir cones]
  end

  subgraph think [Can machines think?]
    direction TB
    t1[Can machines think?] --> t2[Imitation Game]
    t2 --> t3[Nine objections: feelings, Gödel, learning]
  end

  subgraph life [His life]
    direction TB
    l1[Cambridge] --> l2[School and Christopher Morcom 🔒 trust 5]
    l1 --> l3[Running]
    l1 --> l4[Princeton]
  end

  subgraph puzzle [Cipher puzzle]
    direction TB
    p1["Decode KHOOR"] -->|correct: +2, solved_puzzle| p2[Solved]
    p1 -->|wrong| p3[Try again or give up]
    p3 -->|correct: +1, solved_puzzle| p2
  end

  subgraph war [The war 🔒 trust 6]
    direction TB
    w1[Can't say much] --> w2[Was it important?] --> w3[The bicycle chain]
  end

  machine --> hub
  think --> hub
  hub{{Hub: what next?}}
  hub --> machine & think & life & puzzle & chess[Chess]
  hub -.->|🔒 trust 6| war
  life --> hub
  puzzle --> hub
  chess --> hub
  war --> hub

  hub -->|"I should go"| pick{Pick ending: first rule that matches}
  pick -->|"trust 8 + his machine + Imitation Game + solved puzzle"| e1[[The Reverse Turing Test]]
  pick -->|"trust 7 + talked about Cambridge"| e2[[A Good Friend]]
  pick -->|"trust 4"| e3[[A Polite Goodbye]]
  pick -->|otherwise| e4[[Back to Work]]
```

**How choices matter:**
- **Trust** (0–10, starts at 3): kind or curious answers add 1–2, rude ones take 1 away. It unlocks topics (🔒) and decides the ending.
- **Locked topics** are still shown, with a hint (e.g. *"He goes rather quiet. Perhaps build more trust first."*), so users know there is more to find. The server enforces the lock, so it can't be bypassed (T-SEC-04).
- **Topic memory:** Turing refers back to earlier topics (`textIf`), and the endings depend on which topics were discussed.
- **Recovery:** a wrong puzzle answer gives a retry or a way out, and every node has at least one option that is always open (checked by the validator), so nobody gets stuck.

**Ending balance** (10,000 random playthroughs, #49): Reverse Turing Test about 7–11%, Friend about 41–43%, Polite about 39–43%, Back to Work about 7–9%.

## Figure 2: Full node map

Every node and option in `turing.json`. Numbers are trust changes; dotted arrows are locked until the trust shown.

<details>
<summary>Show the full map (first 36 nodes, 77 options)</summary>

```mermaid
flowchart LR
  intro -->|"+1"| machine_room
  intro --> electronic_brain
  intro -->|"-1"| messy
  messy -->|"+1"| machine_room
  messy --> hub
  electronic_brain -->|"+1"| machines_think
  electronic_brain --> machine_room
  machine_room -->|"+1"| universal_machine
  machine_room -->|"+1"| machines_think
  machine_room -->|"+1"| programming
  machine_room -->|"+1"| morphogenesis
  machine_room --> hub
  universal_machine -->|"+1"| cambridge
  universal_machine --> machines_think
  cambridge -->|"+1"| running
  cambridge -->|"+1"| school
  cambridge -->|"+1"| princeton
  cambridge --> hub
  school -.->|"+1 🔒 trust 5"| morcom
  school -->|"+1"| hub
  morcom -->|"+2"| hub
  morcom -->|"+2"| hub
  running -->|"+1"| hub
  running --> hub
  machines_think -->|"+2"| imitation_game
  machines_think -->|"-1"| rebuttal
  machines_think -->|"+1"| imitation_game
  rebuttal -->|"+1"| imitation_game
  rebuttal --> lovelace
  lovelace -->|"+1"| imitation_game
  lovelace --> hub
  imitation_game -->|"+1"| hub
  imitation_game -->|"+1"| are_you_machine
  imitation_game -->|"+1"| objections
  are_you_machine -->|"+1"| hub
  hub --> machine_room
  hub --> machines_think
  hub --> cambridge
  hub --> chess
  hub --> puzzle
  hub -.->|"🔒 trust 6"| war_secret
  hub --> ENDING{{pick ending}}
  chess -->|"+1"| hub
  chess -->|"+1"| hub
  puzzle -->|"+2"| puzzle_right
  puzzle --> puzzle_wrong
  puzzle --> puzzle_wrong
  puzzle_wrong -->|"+1"| puzzle_right
  puzzle_wrong --> hub
  puzzle_right -.->|"🔒 trust 6"| war_secret
  puzzle_right --> hub
  war_secret -->|"+1"| hub
  war_secret -->|"+1"| war_important
  war_important -->|"+1"| hub
  war_important -->|"+1"| bicycle
  programming -->|"+1"| programming_bugs
  programming -->|"+1"| hooter
  programming --> hub
  programming_bugs -->|"+1"| hub
  hooter -->|"+1"| sonnet
  hooter --> hub
  objections --> sonnet
  objections -->|"+1"| godel
  objections -->|"+1"| child_machine
  objections --> hub
  sonnet -->|"+1"| hub
  sonnet -->|"-1"| hub
  godel -->|"+1"| hub
  child_machine -->|"+1"| hub
  child_machine -->|"+1"| hub
  morphogenesis -->|"+1"| fir_cones
  morphogenesis --> hub
  fir_cones -->|"+1"| hub
  princeton -->|"+1"| hub
  princeton --> hub
  bicycle -->|"+1"| hub
  bicycle --> hub
  ENDING -.-> ending_reverse_test & ending_friend & ending_polite & ending_cold
```
</details>
