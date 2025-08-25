
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post("/", async (req, res) => {
  const { userMessage, userId } = req.body;

  try {
    const prompt = `The user said: "${userMessage}". 
    Task:
    1. If this is related to gold investment, answer with one fact about digital gold. 
    2. Then politely ask if they want to purchase digital gold. 
    3. If it's not about gold, just say it's unrelated.`;

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const llmReply = response.text();

    const lowerMsg = userMessage.toLowerCase();
    if (lowerMsg.includes("buy") || lowerMsg.includes("purchase")) {
      return res.json({
        reply: "Great! Redirecting you to purchase digital gold...",
        redirectApi: "/api/buy-gold"
      });
    }

    res.json({ reply: llmReply });
  } catch (error) {
    console.error("Error in chatRoute:", error);
    res.status(500).json({ error: "Chat API failed" });
  }
});

module.exports = router;
