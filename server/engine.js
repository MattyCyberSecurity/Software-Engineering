/**
 * Conversation engine: pure functions that run the conversation using the
 * JSON data in data/turing.json. No Express code here, so it can be tested
 * on its own (see engine.test.js).
 *
 * A conversation "state" looks like:
 * { nodeId, trust, flags: [], topics: [], chosen: [], ended }
 * @module engine
 */

/**
 * Keep a number between a minimum and maximum.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Check whether the conversation state meets a set of requirements.
 * @param {{trustMin?: number, flags?: string[], topics?: string[]}} [requires]
 * @param {object} state - Current conversation state
 * @returns {boolean} true if there are no requirements or all are met
 */
export function meetsRequirements(requires, state) {
  if (!requires) return true;
  if (requires.trustMin !== undefined && state.trust < requires.trustMin) return false;
  if (requires.flags && !requires.flags.every((f) => state.flags.includes(f))) return false;
  if (requires.topics && !requires.topics.every((t) => state.topics.includes(t))) return false;
  return true;
}

/**
 * Choose the ending: the first ending in config.endings whose requirements are met.
 * @param {object} data - Conversation data
 * @param {object} state - Current conversation state
 * @returns {string} id of the ending node
 */
export function pickEnding(data, state) {
  return data.config.endings.find((e) => meetsRequirements(e.requires, state)).node;
}

/**
 * Move the conversation to a node, remembering its topic.
 * "@ending" lets the engine pick the ending.
 * @param {object} data - Conversation data
 * @param {object} state - Current conversation state
 * @param {string} nodeId - Node to move to
 * @returns {object} new state
 */
function enterNode(data, state, nodeId) {
  const id = nodeId === "@ending" ? pickEnding(data, state) : nodeId;
  const node = data.nodes[id];
  const topics =
    node.topic && !state.topics.includes(node.topic) ? [...state.topics, node.topic] : state.topics;
  return { ...state, nodeId: id, topics, ended: node.type === "ending" };
}

/**
 * The choices the user can currently see ("once" choices disappear after use).
 * @param {object} node
 * @param {object} state
 * @returns {object[]}
 */
function visibleChoices(node, state) {
  return (node.choices || []).filter((c) => !(c.once && state.chosen.includes(`${node.id}:${c.id}`)));
}

/**
 * Start a new conversation.
 * @param {object} data - Conversation data
 * @returns {object} starting state
 */
export function startConversation(data) {
  const state = { nodeId: null, trust: data.config.trust.start, flags: [], topics: [], chosen: [], ended: false };
  return enterNode(data, state, data.config.startNode);
}

/**
 * Apply the user's choice. Rules are checked here, so the client cannot cheat.
 * @param {object} data - Conversation data
 * @param {object} state - Current conversation state
 * @param {string} choiceId - id of the chosen option
 * @returns {{state?: object, error?: string}} the new state, or an error message
 */
export function applyChoice(data, state, choiceId) {
  if (state.ended) return { error: "The conversation has ended" };

  const node = data.nodes[state.nodeId];
  const choice = visibleChoices(node, state).find((c) => c.id === choiceId);
  if (!choice) return { error: "That option isn't available" };
  if (!meetsRequirements(choice.requires, state)) return { error: "That option is locked" };

  const effects = choice.effects || {};
  const { min, max } = data.config.trust;
  const updated = {
    ...state,
    trust: clamp(state.trust + (effects.trust || 0), min, max),
    flags: [...new Set([...state.flags, ...(effects.setFlags || [])])],
    chosen: [...state.chosen, `${node.id}:${choice.id}`],
  };
  return { state: enterNode(data, updated, choice.next) };
}

/**
 * Build the message the client is allowed to see. Hides next ids and effects,
 * and marks options that are still locked (Week 9 lecture "responseOptions").
 * @param {object} data - Conversation data
 * @param {object} state - Current conversation state
 * @returns {{text: string, mood: string, type: string, ending?: object, responseOptions: object[]}}
 */
export function toBotMessage(data, state) {
  const node = data.nodes[state.nodeId];
  const variant = (node.textIf || []).find((v) => meetsRequirements(v.requires, state));
  return {
    text: variant ? variant.text : node.text,
    mood: node.mood,
    type: node.type,
    ending: node.ending,
    responseOptions: visibleChoices(node, state).map((c) =>
      meetsRequirements(c.requires, state)
        ? { id: c.id, label: c.label }
        : { id: c.id, label: c.label, locked: true, hint: c.lockedHint }
    ),
  };
}
