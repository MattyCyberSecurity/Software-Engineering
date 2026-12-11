# Development Log

> Short, honest entries whenever something breaks, surprises us, or we try an approach. A few lines each. Feeds the report's Testing and Process sections.

| Date | Who | What happened / problem | What we tried | Outcome | Issue / PR |
|---|---|---|---|---|---|
| 2026-11-26 | tgcwrightiscool | Initial planning docs drafted (requirements, API contract, data format) | Checked against Week 3, 5 and 9 lectures | Opened PR for team review | Planning PR |
| 2026-12-10 | tgcwrightiscool | First version of the conversation routes crashed on bad requests (500 + stack trace, HTML errors) | Sent awkward requests with curl, then added input checks, body limit, JSON 404 and an error handler | Fixed, with API tests T-SEC-01…05 | #50, #56 |
| 2026-12-11 | tgcwrightiscool | Reverse Turing Test ending far too easy: 67.7% of 5,000 random playthroughs | A: trust 8 → 62% (trust rises on almost every choice, so a higher number barely helps). B: + must see his machine → 25%. C: must solve the puzzle → 28%. D: all three → 11%, but "friend" jumped to 70%. E–H: raised friend/polite thresholds; friend still 55–62% until it also needed a personal topic (Cambridge) | Chosen (I): reverse test 11%, friend 41%, polite 39%, cold 8% (10,000 runs). All four endings reachable; the special ending now rewards real engagement | #49 |
| 2026-12-11 | tgcwrightiscool | The balance change broke test T-ENG-10, which was written for the old rule | Rewrote it for the new rule and added T-ENG-11 so the old "easy" path can't come back | 31 tests pass | #49 |
