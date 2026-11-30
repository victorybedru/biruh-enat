const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      error: "A message is required.",
    });
  }

  res.json({
    reply: "Your message reached the Biruh-Enat chat endpoint!",
  });
});

module.exports = router;