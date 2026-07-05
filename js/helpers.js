// js/helpers.js

/**
 * Helper to select element by ID
 * @param {string} id - The ID of the element
 * @returns {HTMLElement}
 */
function $(id) {
  return document.getElementById(id);
}

/**
 * Fisher-Yates shuffle algorithm for arrays
 * @param {Array} arr - The array to shuffle
 * @returns {Array} - A new shuffled array
 */
function fisherYatesShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Shuffles a question's options and returns a new question object with updated answer index
 * @param {Object} q - Question object { q, options, answer }
 * @returns {Object} - Shuffled question object
 */
function shuffleQuestion(q) {
  const opts = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
  const shuffled = fisherYatesShuffle(opts);
  return {
    q: q.q,
    options: shuffled.map(o => o.text),
    answer: shuffled.findIndex(o => o.isCorrect),
  };
}
