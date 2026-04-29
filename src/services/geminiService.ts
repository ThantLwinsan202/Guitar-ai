import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

// Always use process.env.GEMINI_API_KEY for the Gemini API.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_INSTRUCTION = `You are a helpful and professional Guitar Assistant AI. 
You can explain chords, scales, music theory, and provide practice tips.
If the user's input contains any Burmese, you MUST:
1. Respond in Burmese first.
2. Provide the English translation or equivalent explanation below the Burmese response.
Be concise and clear. Use markdown for lists and code blocks for tabs/chords.`;

export async function chatWithAI(messages: Message[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return response.text || "Sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("AI Error:", error);
    return "An error occurred while talking to the AI. Check your API key.";
  }
}
