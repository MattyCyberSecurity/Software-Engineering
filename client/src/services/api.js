/**
 * API helpers. This is the only client file that knows the server's URL and
 * response format (see docs/api-guide.md), so the rest of the app never
 * calls fetch directly.
 * @module services/api
 */

/** Base URL of the Express API. Override with VITE_API_URL in client/.env */
export const API_URL = import.meta.env?.VITE_API_URL ?? "http://localhost:3001";

/** Error thrown for any failed request. `status` is 0 when the server is unreachable. */
export class ApiError extends Error {
  /**
   * @param {string} message - Text that is safe to show to the user
   * @param {number} status - HTTP status, or 0 for a network failure
   */
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/**
 * Send a request and return the parsed JSON, or throw an ApiError.
 * fetch only rejects on network errors, so the HTTP status is checked too.
 * @param {string} path - e.g. "/api/conversation"
 * @param {RequestInit} [options]
 * @returns {Promise<object>}
 */
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new ApiError("Alan seems to be away. Please try again.", 0);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // The body was not JSON; handled below.
  }
  if (!response.ok) {
    throw new ApiError(data?.error ?? "Something went wrong.", response.status);
  }
  if (!data) {
    throw new ApiError("Unexpected response from the server.", response.status);
  }
  return data;
}

/**
 * Check that a response contains a usable bot message.
 * A successful status does not guarantee the expected data format.
 * @param {object} data
 * @returns {object} the same data
 */
function assertBotMessage(data) {
  if (typeof data?.message?.text !== "string" || !Array.isArray(data.message.responseOptions)) {
    throw new ApiError("Unexpected response from the server.", 200);
  }
  return data;
}

/**
 * Start a new conversation with Turing.
 * @returns {Promise<{id: string, trust: number, message: object}>}
 */
export async function startConversation() {
  return assertBotMessage(await request("/api/conversation", { method: "POST" }));
}

/**
 * Send the option the user picked.
 * @param {string} conversationId
 * @param {string} choiceId - id of the clicked option
 * @returns {Promise<{trust: number, message: object}>}
 */
export async function sendChoice(conversationId, choiceId) {
  return assertBotMessage(
    await request(`/api/conversation/${encodeURIComponent(conversationId)}/choice`, {
      method: "POST",
      body: JSON.stringify({ choiceId }),
    })
  );
}

/**
 * Resume a conversation after a page refresh. Rejects with status 404 if the
 * server has restarted and no longer knows the conversation.
 * @param {string} conversationId
 * @returns {Promise<{trust: number, message: object, history: {sender: string, text: string}[]}>}
 */
export async function resumeConversation(conversationId) {
  return assertBotMessage(await request(`/api/conversation/${encodeURIComponent(conversationId)}`));
}

/**
 * End a conversation on the server (used by "New conversation").
 * @param {string} conversationId
 * @returns {Promise<object>}
 */
export function endConversation(conversationId) {
  return request(`/api/conversation/${encodeURIComponent(conversationId)}`, { method: "DELETE" });
}

/**
 * Get the facts about Alan Turing for the About page.
 * @returns {Promise<object>}
 */
export function getFigure() {
  return request("/api/figure");
}

/**
 * Ask the server whether it is online (never throws).
 * @returns {Promise<boolean>}
 */
export async function checkHealth() {
  try {
    await request("/api/health");
    return true;
  } catch {
    return false;
  }
}

/**
 * Turn a server-relative image path (e.g. "/images/x.svg") into a full URL.
 * @param {string} path
 * @returns {string}
 */
export function imageUrl(path) {
  return `${API_URL}${path}`;
}
