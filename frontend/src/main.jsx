import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { getReply, previewMode } from './chatApi.js';
import './style.css';

const greeting = {
  role: 'assistant',
  text: 'Hello, I’m Alan Turing. What would you like to know about my life or work?'
};

function Portrait({ small = false }) {
  const [failed, setFailed] = useState(false);
  const imageClass = small ? 'avatar' : 'portrait';
  if (failed) {
    return <span className={imageClass}>AT</span>;
  }
  return (
    <span className={imageClass}>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg"
        alt={small ? '' : 'Alan Turing, 1951'}
        onError={() => setFailed(true)}
      />
    </span>
  );
}

function Message({ message }) {
  const isUser = message.role === 'user';
  const messageClass = isUser ? 'message user' : 'message';
  const sender = isUser ? 'You' : 'Alan Turing';
  return (
    <div className={messageClass}>
      {isUser ? <span className="avatar">Y</span> : <Portrait small />}
      <div className="bubble">
        <small>{sender}</small>
        <p>{message.text}</p>
      </div>
    </div>
  );
}

function Chat() {
  const [messages, setMessages] = useState([greeting]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const transcript = useRef(null);

  useEffect(() => {
    if (transcript.current) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [messages, loading]);

  async function send(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text || loading) {
      return;
    }
    const updatedMessages = [...messages, { role: 'user', text }];
    setMessages(updatedMessages);
    setQuestion('');
    setLoading(true);
    setError('');
    // Send the question and recent history to the API.
    try {
      const reply = await getReply({
        message: text,
        chapterId: null,
        history: messages.slice(-8)
      });
      setMessages([...updatedMessages, { role: 'assistant', text: reply }]);
    } catch {
      setError('Could not get a reply. Please try again.');
      setMessages(messages);
      setQuestion(text);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessages([greeting]);
    setQuestion('');
    setError('');
  }

  return (
    <section className="chat-page chat-layout">
      <aside className="profile">
        <small>ARCHIVE / A.M.T.</small>
        <Portrait />
        <a
          className="credit"
          href="https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg"
        >
          Portrait: Elliott &amp; Fry, 1951
        </a>
        <h2>Alan Turing</h2>
        <p>1912 – 1954</p>
        <p>Mathematician, codebreaker and computing pioneer.</p>
        <button
          className="secondary"
          onClick={reset}
          disabled={loading}
        >
          + New conversation
        </button>
      </aside>
      <div className="chat-panel">
        <div className="chat-heading">
          <small>{previewMode ? 'UI PREVIEW' : 'HISTORICAL RECONSTRUCTION'}</small>
          <h1>Conversation with Alan</h1>
        </div>
        <div
          className="transcript"
          ref={transcript}
          role="log"
          aria-label="Conversation history"
        >
          {messages.map((message, index) => (
            <Message key={index} message={message} />
          ))}
          {loading && <p role="status">Waiting for a response…</p>}
        </div>
        <form onSubmit={send}>
          {error && <p role="alert" className="error">{error}</p>}
          <label htmlFor="question">Your message</label>
          <div className="composer">
            <input
              id="question"
              value={question}
              onChange={event => setQuestion(event.target.value)}
              placeholder="Ask Alan a question…"
              maxLength={1000}
              disabled={loading}
            />
            <button
              className="send"
              disabled={loading || !question.trim()}
              aria-label="Send message"
            >
              ↑
            </button>
          </div>
        </form>
        <p className="disclaimer">
          {previewMode
            ? 'Preview only · Replies are placeholders.'
            : 'Historical reconstruction · Not authentic quotations.'}
        </p>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <header className="container brand">
        T_ &nbsp; THE TURING FILES
      </header>
      <main className="container">
        <Chat />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
