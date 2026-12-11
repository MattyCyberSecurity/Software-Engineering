import { useFigure } from "../hooks/useFigure.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

/**
 * About Alan Turing: facts, a timeline and sources from /api/figure. The
 * timeline covers sensitive events, so it sits behind a content note and
 * stays closed until the reader opens it.
 */
export default function AboutPage() {
  useDocumentTitle("About Alan Turing | The Turing Files");
  const { figure, error } = useFigure();

  if (error) {
    return (
      <section className="chat-page about">
        <p role="alert" className="error">Could not load this page. {error}</p>
      </section>
    );
  }
  if (!figure) {
    return (
      <section className="chat-page about">
        <p role="status">Loading…</p>
      </section>
    );
  }

  return (
    <section className="chat-page about">
      <small>ARCHIVE / A.M.T.</small>
      <h1>{figure.name}</h1>
      <p>
        {figure.years} · {figure.setting}
      </p>
      <p>{figure.summary}</p>

      <h2>Timeline</h2>
      <p className="content-note">
        <strong>Content note:</strong> {figure.contentNote}
      </p>
      <details>
        <summary>Show the timeline</summary>
        <ol className="timeline">
          {figure.timeline.map((item) => (
            <li key={`${item.year}-${item.event}`}>
              <strong>{item.year}</strong> {item.event}
            </li>
          ))}
        </ol>
      </details>

      <h2>Sources</h2>
      <ul className="sources">
        {figure.sources.map((source) => (
          <li key={source}>{source}</li>
        ))}
      </ul>
    </section>
  );
}
