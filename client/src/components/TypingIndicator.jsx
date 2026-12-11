import Portrait from "./Portrait.jsx";

/** Three bouncing dots while Alan "types" a reply (Week 9 micro-interaction). */
export default function TypingIndicator() {
  return (
    <div className="message" role="status">
      <Portrait small />
      <div className="bubble typing">
        <span className="visually-hidden">Alan is typing</span>
        <span className="dot" aria-hidden="true" />
        <span className="dot" aria-hidden="true" />
        <span className="dot" aria-hidden="true" />
      </div>
    </div>
  );
}
