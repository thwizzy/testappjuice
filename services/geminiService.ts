
import { GoogleGenAI, Type } from "@google/genai";
import { JUICES } from "../constants";
import { RecommendationResponse } from "../types";

export const getJuiceRecommendation = async (userPrompt: string): Promise<RecommendationResponse | null> => {
  try {
    // Initializing GoogleGenAI inside the function to ensure process.env.API_KEY is current
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const juiceListStr = JUICES.map(j => `${j.id}: ${j.name} (${j.description})`).join('\n');
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a Student Juice Sommelier for "Zest & Bloom". A student is looking for a drink.
      Available Menu:
      ${juiceListStr}

      User Input: "${userPrompt}"
      
      Instructions:
      1. Recommend exactly one juice ID from the list.
      2. Provide a 'personalizedReason' that relates specifically to student life (e.g., studying, exams, late nights, hangovers, gym, budget).
      3. Provide a 'healthTip' that helps a student stay healthy in a hostel environment.
      
      Respond in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedJuiceId: {
              type: Type.STRING,
              description: 'The exact ID of the juice from the provided list.',
            },
            personalizedReason: {
              type: Type.STRING,
              description: 'A friendly explanation linking the juice to their student life scenario.',
            },
            healthTip: {
              type: Type.STRING,
              description: 'A relevant nutritional or lifestyle tip for a student.',
            },
          },
          required: ["recommendedJuiceId", "personalizedReason", "healthTip"],
        },
      },
    });

    // Accessing .text property directly as per guidelines (it is a getter, not a method)
    return JSON.parse(response.text.trim()) as RecommendationResponse;
  } catch (error) {
    console.error("Gemini recommendation error:", error);
    return null;
  }
};
