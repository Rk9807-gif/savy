"use server";

import { GoogleGenAI } from "@google/genai";

/*
Centralized client (industry pattern)

Why?
- Client is stateless (only API key)
- Faster: reused between requests
- Serverless platforms reuse module memory

Clients that depend on cookies or sessions
should be created inside functions.
*/
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function askGemini(userPrompt, history) {
  try {

    const contents = [];

    history?.length && (
      history.map(item=> 
        contents.push({role : "user" , parts : [{text: item.question}]},{role : "model" , parts : [{text: item.answer}]}))
    )


    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userPrompt,
    });

    return result.text || "No response text.";
  } catch (error) {
    console.error("AI Error:", error);
    return `Error: ${error.message}`;
  }
}
