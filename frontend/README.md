# The Turing Files — React frontend
Extract into a fresh folder, open it in VS Code and run `npm install` then `npm run dev`.
Open the URL Vite prints (usually http://localhost:5173).

## Files
- `src/main.jsx`: React app, portrait, speech bubbles and message form.
- `src/style.css`: appearance and responsive layout.
- `src/chatApi.js`: API request and clearly labelled preview response (no simulated delay).

## Integration
Create `.env.local` containing `VITE_CHAT_API_URL=http://localhost:3001/api/chat` (adjust to your team's endpoint), then restart Vite.
POST body: `message`, `chapterId: null` (compatibility), `history` (up to eight previous messages with role and text).
Expected response: JSON with a string `reply`. Backend must allow the frontend origin if using CORS.
No backend is included. Portrait requires internet; verify image reuse rights. Acknowledge AI assistance and test before submission.
