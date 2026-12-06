// utils/helpers.js - small reusable helper functions

// Escapes special characters so user search text is treated as plain text
const escapeRegex = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Makes a unique report ID such as "LF-K3J9Q-4821"
const makeReportId = () => {
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `LF-${random}-${Date.now().toString().slice(-4)}`;
};

module.exports = { escapeRegex, makeReportId };
