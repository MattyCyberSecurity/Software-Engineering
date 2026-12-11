import Portrait from "./Portrait.jsx";
import TrustMeter from "./TrustMeter.jsx";

/**
 * Side panel: portrait, short bio, trust meter and the "new conversation" button.
 * @param {{trust: number, busy: boolean, onRestart: Function}} props
 */
export default function ProfilePanel({ trust, busy, onRestart }) {
  return (
    <aside className="profile">
      <small>ARCHIVE / A.M.T.</small>
      <Portrait />
      <a className="credit" href="https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg">
        Portrait: Elliott &amp; Fry, 1951
      </a>
      <h2>Alan Turing</h2>
      <p className="years">1912 – 1954</p>
      <p className="bio">Mathematician, codebreaker and computing pioneer.</p>
      <TrustMeter trust={trust} />
      <button className="secondary" onClick={onRestart} disabled={busy}>
        + New conversation
      </button>
    </aside>
  );
}
