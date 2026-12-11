import { useEffect, useRef } from "react";

/**
 * Shown when the conversation reaches an ending. Focus moves to the heading
 * so keyboard and screen reader users notice the change (Week 8).
 * @param {{ending: {title: string, summary: string}, onRestart: Function}} props
 */
export default function EndingCard({ ending, onRestart }) {
  const heading = useRef(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="ending" aria-labelledby="ending-title">
      <small>ENDING</small>
      <h2 id="ending-title" tabIndex={-1} ref={heading}>
        {ending.title}
      </h2>
      <p>{ending.summary}</p>
      <button className="primary" onClick={onRestart}>
        Talk to Alan again
      </button>
    </section>
  );
}
