import { useEffect, useRef } from "react";
import { useChat } from "../hooks/useChat.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import ProfilePanel from "../components/ProfilePanel.jsx";
import Transcript from "../components/Transcript.jsx";
import ChoiceButtons from "../components/ChoiceButtons.jsx";
import EndingCard from "../components/EndingCard.jsx";
import TuringAvatar from "../components/TuringAvatar.jsx"; // by Mason Hood

/** The conversation page: presentation only, the logic is in useChat. */
export default function ChatPage() {
  useDocumentTitle("Conversation with Alan | The Turing Files");
  const { state, choose, restart } = useChat();
  const choicesRef = useRef(null);

  // After Alan replies, move focus to the options so keyboard users can carry on.
  useEffect(() => {
    if (!state.loading && !state.ending && state.messages.length > 1) {
      choicesRef.current?.focus({ preventScroll: true });
    }
  }, [state.messages.length, state.loading, state.ending]);

  const waiting = state.loading && state.messages.length === 0;
  // If the server lost the conversation, or it never started, the only way on is a fresh start.
  const canRestart = state.expired || state.messages.length === 0;

  return (
    <section className="chat-page chat-layout">
      <ProfilePanel trust={state.trust} busy={state.loading} onRestart={restart} />
      <div className="chat-panel">
        <div className="chat-heading">
          <small>HISTORICAL RECONSTRUCTION</small>
          <h1>Conversation with Alan</h1>
        </div>

        {waiting && <p className="notice" role="status">Knocking on the laboratory door…</p>}
        <Transcript messages={state.messages} loading={state.loading} />

        <div className="choice-area">
          {state.error && (
            <div role="alert" className="error">
              <p>{state.error}</p>
              {canRestart && (
                <button className="secondary" onClick={restart}>
                  Start again
                </button>
              )}
            </div>
          )}
          {state.ending ? (
            <EndingCard ending={state.ending} onRestart={restart} />
          ) : (
            state.options.length > 0 && (
              <ChoiceButtons ref={choicesRef} options={state.options} busy={state.loading} onChoose={choose} />
            )
          )}
        </div>

        <p className="disclaimer">Historical reconstruction · Not authentic quotations.</p>
      </div>
      <TuringAvatar isThinking={state.loading} />
    </section>
  );
}
