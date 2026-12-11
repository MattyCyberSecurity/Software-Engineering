import { useCallback, useEffect, useReducer, useRef } from "react";
import { chatReducer, initialState } from "../state/chatReducer.js";
import {
  startConversation,
  sendChoice,
  resumeConversation,
  endConversation,
} from "../services/api.js";
import { typingDelay, pause } from "../utils/timing.js";

const STORAGE_KEY = "turing-conversation-id";

/** Read the saved conversation id (storage can be blocked, so never throw). */
function readSavedId() {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Save or clear the conversation id so a page refresh can resume. */
function saveId(id) {
  try {
    if (id) sessionStorage.setItem(STORAGE_KEY, id);
    else sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage unavailable: the conversation simply will not survive a refresh.
  }
}

/**
 * Runs a conversation with Alan: owns the reducer, talks to the API and
 * dispatches the matching actions. Components only read `state` and call
 * `choose` / `restart`.
 * @returns {{state: object, choose: Function, restart: Function}}
 */
export function useChat() {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  const started = useRef(false);

  /** Start a brand new conversation. */
  const begin = useCallback(async () => {
    dispatch({ type: "START" });
    try {
      const data = await startConversation();
      saveId(data.id);
      dispatch({ type: "STARTED", id: data.id, message: data.message, trust: data.trust });
    } catch (err) {
      dispatch({ type: "FAILURE", message: err.message });
    }
  }, []);

  // On first load: resume the saved conversation, or start a new one.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      const savedId = readSavedId();
      if (savedId) {
        try {
          const data = await resumeConversation(savedId);
          dispatch({ type: "RESUMED", id: savedId, message: data.message, trust: data.trust, history: data.history });
          return;
        } catch {
          saveId(null); // The server restarted or the id is stale.
        }
      }
      begin();
    })();
  }, [begin]);

  /**
   * The user pressed a response button.
   * @param {{id: string, label: string}} option
   */
  const choose = useCallback(
    async (option) => {
      if (state.loading || !state.conversationId) return;
      dispatch({ type: "CHOOSE", label: option.label });
      try {
        const asked = Date.now();
        const data = await sendChoice(state.conversationId, option.id);
        await pause(typingDelay(data.message.text) - (Date.now() - asked));
        dispatch({ type: "REPLY", message: data.message, trust: data.trust });
      } catch (err) {
        dispatch({ type: "FAILURE", message: err.message, expired: err.status === 404 });
      }
    },
    [state.loading, state.conversationId]
  );

  /** Throw the current conversation away and start again. */
  const restart = useCallback(async () => {
    if (state.conversationId) endConversation(state.conversationId).catch(() => {});
    saveId(null);
    await begin();
  }, [state.conversationId, begin]);

  return { state, choose, restart };
}
