
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const getAIClient = () => {
  // Always use process.env.API_KEY directly within the initialization object
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export async function generateAgentResponse(
  modelName: string,
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number = 2000
): Promise<string> {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: modelName,
    contents: userPrompt,
    config: {
      systemInstruction: systemPrompt,
      // When setting maxOutputTokens, a corresponding thinkingBudget should be included for reasoning models
      maxOutputTokens: maxTokens,
      thinkingConfig: { thinkingBudget: Math.min(maxTokens, 32768) },
      temperature: 0.7,
    },
  });

  return response.text || "No response from model.";
}

export async function extractKeywords(text: string): Promise<string[]> {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Extract the 5 most important keywords from this text as a JSON array of strings: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });

  try {
    // Accessing the .text property directly as per latest SDK guidelines
    const jsonStr = response.text?.trim() || "[]";
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse keywords JSON", e);
    return [];
  }
}

export async function formatMarkdown(text: string): Promise<string> {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Refine and format the following text into professional Markdown. Use clear headings, bullet points, and code blocks if applicable: \n\n${text}`,
    config: {
      systemInstruction: "You are a Markdown formatting specialist.",
    }
  });
  return response.text || text;
}
