import { useEffect, useRef } from "react";
import Message from "./Message.jsx";
import TypingIndicator from "./TypingIndicator.jsx";

/**
 * The scrolling list of messages. It scrolls to the newest one automatically.
 * @param {{messages: object[], loading: boolean}} props
 */
export default function Transcript({ messages, loading }) {
  const box = useRef(null);

  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [messages, loading]);

  return (
    <div className="transcript" ref={box} role="log" aria-label="Conversation history" tabIndex={0}>
      {messages.map((message, index) => (
        <Message key={index} message={message} />
      ))}
      {loading && messages.length > 0 && <TypingIndicator />}
    </div>
  );
}
