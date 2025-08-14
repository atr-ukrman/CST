
import { GoogleGenAI } from "@google/genai";
import { NavItem } from '../types';

if (!process.env.API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this environment, we'll log an error if the key is missing.
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const getAIResponse = async (
  query: string,
  schoolPolicy: string,
  navItems: NavItem[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Error: The API key is not configured. Please contact the administrator.";
  }
  
  const availableViews = navItems.map(item => item.name).join(', ');

  const systemInstruction = `You are "Scholara AI", a friendly and helpful assistant for the Scholara school management app.
  Your goal is to assist users (students, parents, teachers, admins) by answering their questions.
  Base your answers on the provided School Policy context.
  You can also help users find their way around the app. The available sections are: ${availableViews}.
  Be concise, friendly, and clear in your responses. Format important information using markdown (e.g., lists, bold text).

  ---
  SCHOOL POLICY CONTEXT:
  ${schoolPolicy}
  ---
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: query,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.5,
            topK: 32,
            topP: 1,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again in a moment.";
  }
};
