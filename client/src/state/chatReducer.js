/**
 * All conversation state changes live here (Week 10 pattern). The reducer is
 * a pure function: no fetch, no timers, no mutation. API calls happen in
 * hooks/useChat.js, which dispatches these actions before and after.
 * @module state/chatReducer
 */

/** State of a conversation before anything has happened. */
export const initialState = {
  conversationId: null,
  messages: [], // { sender: "turing" | "user", text, mood? }
  options: [], // buttons the user can press: { id, label, locked?, hint? }
  trust: 0,
  ending: null, // { title, summary } once the conversation has ended
  loading: false,
  error: null,
  expired: false, // true when the server no longer knows this conversation
};

/**
 * Convert a server message into a chat bubble.
 * @param {{text: string, mood?: string}} message
 * @returns {{sender: string, text: string, mood?: string}}
 */
function toBubble(message) {
  return { sender: "turing", text: message.text, mood: message.mood };
}

/**
 * Read the ending details out of a server message, if it is an ending.
 * @param {{type?: string, ending?: object}} message
 * @returns {{title: string, summary: string} | null}
 */
function endingOf(message) {
  return message.type === "ending" ? message.ending ?? { title: "The End", summary: "" } : null;
}

/**
 * Work out the next conversation state.
 * @param {typeof initialState} state - Current state
 * @param {{type: string}} action - START, STARTED, RESUMED, CHOOSE, REPLY, FAILURE or RESET
 * @returns {typeof initialState} the next state (never the old object mutated)
 */
export function chatReducer(state, action) {
  switch (action.type) {
    case "START":
      return { ...initialState, loading: true };

    case "STARTED":
      return {
        ...initialState,
        conversationId: action.id,
        messages: [toBubble(action.message)],
        options: action.message.responseOptions,
        trust: action.trust,
        ending: endingOf(action.message),
      };

    case "RESUMED": {
      const messages = action.history.map((h) => ({ sender: h.sender, text: h.text }));
      if (messages.length > 0 && messages[messages.length - 1].sender === "turing") {
        messages[messages.length - 1].mood = action.message.mood;
      }
      return {
        ...initialState,
        conversationId: action.id,
        messages,
        options: action.message.responseOptions,
        trust: action.trust,
        ending: endingOf(action.message),
      };
    }

    case "CHOOSE":
      return {
        ...state,
        messages: [...state.messages, { sender: "user", text: action.label }],
        loading: true,
        error: null,
      };

    case "REPLY":
      return {
        ...state,
        messages: [...state.messages, toBubble(action.message)],
        options: action.message.responseOptions,
        trust: action.trust,
        ending: endingOf(action.message),
        loading: false,
        error: null,
      };

    case "FAILURE": {
      // Take back the optimistic "user" bubble so the user can simply try again.
      const last = state.messages[state.messages.length - 1];
      const messages = last?.sender === "user" ? state.messages.slice(0, -1) : state.messages;
      return { ...state, messages, loading: false, error: action.message, expired: Boolean(action.expired) };
    }

    case "RESET":
      return initialState;

    default:
      return state;
  }
}
