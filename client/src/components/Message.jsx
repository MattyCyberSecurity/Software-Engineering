import Portrait from "./Portrait.jsx";

/**
 * One speech bubble, from the user or from Alan.
 * @param {{message: {sender: string, text: string, mood?: string}}} props
 */
export default function Message({ message }) {
  const isUser = message.sender === "user";
  const sender = isUser ? "You" : "Alan Turing";
  return (
    <div className={isUser ? "message user" : "message"}>
      {isUser ? <span className="avatar">Y</span> : <Portrait small />}
      <div className="bubble">
        <small>
          {sender}
          {!isUser && message.mood ? ` · ${message.mood}` : ""}
        </small>
        <p>{message.text}</p>
      </div>
    </div>
  );
}
