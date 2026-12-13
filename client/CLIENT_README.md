# The Turing Files: React client

The React front end for the Alan Turing guided-conversation experience. It talks to the Express API in `../server` (see `docs/api-guide.md`).

## Run it
```bash
# 1. Start the API (port 3001)
cd server
npm install
npm start

# 2. Start the client (port 5173), in a second terminal
cd client
npm install
npm run dev
```
Open http://localhost:5173. The server only accepts requests from that address, so the client is set to fail loudly if the port is taken.

`npm test` runs the unit tests (Node's built-in test runner).
Optional: copy `.env.example` to `.env` to point at a different API with `VITE_API_URL`.

## Structure
```
src/
  main.jsx, App.jsx        entry point, header/navigation and the two routes
  pages/                   ChatPage (conversation), AboutPage (facts, timeline, sources)
  components/              Portrait, Message, Transcript, TypingIndicator, ChoiceButtons,
                           TrustMeter, EndingCard, ProfilePanel, ServerStatus
  hooks/                   useChat (reducer + API calls), useServerStatus, useFigure, useDocumentTitle
  state/chatReducer.js     every conversation state change, as a pure function (Week 10)
  services/api.js          the only file that knows the server URL and response format
  utils/timing.js          typing-indicator delay
  style.css                styling (responsive, reduced-motion aware)
```
Responsibilities: components only render; `useChat` owns the API calls; `chatReducer` owns the rules for changing state; `api.js` owns the network. The conversation rules themselves (trust, locked options, endings) live on the server, so the client cannot skip a locked topic.

## Behaviour
- Guided conversation: Alan's reply and a set of response buttons come from the API; there is no free-text input.
- Locked options are shown disabled with a written hint ("Locked: ..."), not by colour alone.
- Trust meter (0 to 10), typing indicator, "Alan is online/offline" status (polls `/api/health`).
- Refreshing the page resumes the same conversation (id kept in `sessionStorage`). If the server has restarted, the user is offered "Start again".
- Errors are shown in plain language and never leave the user stuck (server offline, conversation lost, bad response).
- The About page keeps the timeline, which mentions sensitive events, behind a content note and a closed `<details>`.

## Accessibility
Semantic HTML (real `<button>`s, `<nav>`, `<main>`, headings), `role="log"` transcript, `role="meter"` trust bar with text value, page titles per route, focus moved to the reply options after each message and to the ending heading, keyboard-only play, `prefers-reduced-motion` respected, text alternatives for the portrait.

## Credits and AI acknowledgement
The layout, styling, portrait component and message bubbles are **Jake's** original front end. It was adapted to the final guided-choice API (new API layer, reducer, choice buttons, trust meter, ending screen, About page, routing, tests and component split) by **Matthew, with AI assistance (Claude)**. The animated Turing avatar in the corner of the chat page (`TuringAvatar.jsx` and its CSS at the end of `style.css`) is **Mason's** design, drawing and animation from his early prototype, ported into the client with small changes (JSDoc, hidden from screen readers, and switched off for reduced-motion users). The AI-generated code was run against the real server, tested in a browser and reviewed by Matthew before use.
Portrait: Elliott & Fry, 1951, via Wikimedia Commons (check reuse terms before submitting).
