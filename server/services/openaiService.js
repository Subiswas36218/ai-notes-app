import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const generateSummary = async (text) => {
  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      { role: "system", content: "Summarize the following text concisely." },
      { role: "user", content: text }
    ]
  });

  return response.choices[0].message.content;
};