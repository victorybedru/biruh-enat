const crisisPatterns = [
  /\b(suicid(e|al)|kill myself|end my life)\b/i,
  /\b(hurt myself|self[- ]harm)\b/i,
  /\b(i want to die|i don't want to live)\b/i,
];

function checkSafety(message) {
  if (typeof message !== "string") {
    return {
      flagged: false,
      category: "invalid",
    };
  }

  const flagged = crisisPatterns.some((pattern) =>
    pattern.test(message)
  );

  return {
    flagged,
    category: flagged ? "crisis" : "normal",
  };
}

module.exports = { checkSafety };