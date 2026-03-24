const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const Flow = require('./models/Flow');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected!"))
  .catch(err => console.log("DB Connection Error:", err));


app.post('/api/ask-ai', async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        
        model: "openrouter/auto", 
        messages: [{ role: "user", content: prompt }], 
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
        },
      }
    );

    const aiContent = response.data.choices[0].message.content;
    res.json({ result: aiContent });

  } catch (err) {
    console.log("AI API Error", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to get AI response" });
  }
});


app.post('/api/save-flow', async (req, res) => {
  const { prompt, response } = req.body;
  try {
    const newFlow = new Flow({ prompt, response });
    await newFlow.save();
    res.json({ message: "Data saved successfully" });
  } catch (err) {
    console.log("Save Error:", err);
    res.status(500).json({ error: "Failed to save data" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));