const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ key: process.env.GEMINI_API_KEY });

app.post("/answer", async (req, res) => {
  try {
    const message = req.body.message;
    if (!message)
      return res
        .status(400)
        .json({ success: false, message: "Please type something" });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
    });
    console.log("response:- ", response);

    const outputText = response.candidates[0].content.parts[0].text;

    console.log("output", outputText);
    return res.status(200).json({ success: true, output: outputText });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Gemini API error" });
  }
});

app.listen(8000, () => console.log("Server started on port 8000"));
