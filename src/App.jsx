import { useState, useRef, useEffect } from 'react';
import './App.css';
import TuringAvatar from './TuringAvatar';

function App() {
  const [messages, setMessages] = useState([
    { sender: 'turing', text: "Good afternoon. I'm Alan Turing." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  function getTuringReply(userText) {
    const text = userText.toLowerCase();

    if (text.includes('hello')) {
      return "Hello I'm Alan. How are you today?";
    }
    if (text.includes('alan')) {
      return "I am Alan. What is your name?";
    }
    if (text.includes('think') || text.includes('ai') || text.includes('test')) {
      return "I helped make that.";
    }
    return "Sorry, I can't help with that.";
  }

  function handleSend(e) {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const userMessage = { sender: 'user', text: userText };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const turingReply = { sender: 'turing', text: getTuringReply(userText) };
      setMessages((prev) => [...prev, turingReply]);
      setIsTyping(false);
    }, 1400);
  }

  return (
    <div className="app-layout">
      <div className="chat-wrapper">
        <header className="chat-header">
          <h1>Alan Turing</h1>
        </header>

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="message turing">
              <em>Alan Turing is typing...</em>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-area" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Type a message to Alan Turing..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>

      <TuringAvatar isThinking={isTyping} />
    </div>
  );
}

export default App;