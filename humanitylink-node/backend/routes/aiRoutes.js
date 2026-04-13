const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/ask", async (req, res) => {

  const { question } = req.body;

  try {

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "mistralai/mistral-7b-instruct",
        messages: [
          {
            role: "system",
            content:
              "You are an AI assistant inside a social help platform called HumanityLink. You give helpful advice for safety, harassment, emergencies, and public help situations."
          },
          {
            role: "user",
            content: question
          }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const answer =
      response.data.choices[0].message.content;

    res.json({
      success: true,
      answer: answer
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "AI failed",
      error: error.message
    });

  }

});

module.exports = router;