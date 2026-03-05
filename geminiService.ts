
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "./types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateRecipe = async (query: string): Promise<Recipe> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Suggest an amazing cake recipe based on this request: "${query}". Provide the response in JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          steps: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          difficulty: { type: Type.STRING },
          prepTime: { type: Type.STRING },
          flavorProfile: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["name", "description", "ingredients", "steps", "difficulty", "prepTime"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const chatWithSommelier = async (history: {role: 'user' | 'model', parts: {text: string}[]}[], message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are an elite Cake Sommelier and Master Pastry Chef. You help users find the perfect cake for their occasion, explain flavor pairings, and offer expert baking tips. Keep your tone elegant, warm, and highly professional. Use formatting like bold text for emphasis.",
    }
  });

  // Reconstruct history if provided, but simpler to just use sendMessage
  const result = await chat.sendMessage({ message });
  return result.text;
};

export const visualizeCake = async (prompt: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `A photorealistic, highly detailed, gourmet cake: ${prompt}. Studio lighting, professional food photography, 8k resolution, elegant presentation.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};
