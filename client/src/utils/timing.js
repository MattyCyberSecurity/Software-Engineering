/**
 * Small timing helpers for the "Alan is typing" pause.
 * @module utils/timing
 */

/**
 * How long Alan should seem to "type" for a reply: longer text takes longer,
 * but never too short to notice or long enough to annoy (Week 9).
 * @param {string} text - The reply text
 * @returns {number} milliseconds, between 500 and 1600
 */
export function typingDelay(text) {
  return Math.min(1600, Math.max(500, text.length * 12));
}

/**
 * Wait for some milliseconds. Resolves straight away for zero or less.
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function pause(ms) {
  return ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve();
}
