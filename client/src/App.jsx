import { NavLink, Route, Routes } from "react-router-dom";
import ChatPage from "./pages/ChatPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ServerStatus from "./components/ServerStatus.jsx";

/** Page frame (header and navigation) plus the two routes. */
export default function App() {
  return (
    <>
      <header className="container brand">
        <span>THE TURING FILES<span className="stamp">MANCHESTER · 1950</span></span>
        <nav aria-label="Main">
          <NavLink to="/" end>Chat</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <ServerStatus />
      </header>
      <main className="container">
        <Routes>
          <Route index element={<ChatPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<p className="chat-page">Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
