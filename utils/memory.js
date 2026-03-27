// utils/memory.js

let conversationHistory = [];

/**
 * Adds a message to the conversation history.
 * @param {string} message - The message to add.
 */
function addMessage(message) {
    conversationHistory.push({ message, timestamp: new Date().toISOString() });
}

/**
 * Retrieves the entire conversation history.
 * @returns {Array} - Array of messages with timestamps.
 */
function getConversationHistory() {
    return conversationHistory;
}

/**
 * Clears the conversation history.
 */
function clearHistory() {
    conversationHistory = [];
}

/**
 * Retrieves the last N messages from the conversation history.
 * @param {number} n - Number of messages to retrieve.
 * @returns {Array} - Array of last N messages.
 */
function getLastNMessages(n) {
    return conversationHistory.slice(-n);
}

module.exports = { addMessage, getConversationHistory, clearHistory, getLastNMessages };