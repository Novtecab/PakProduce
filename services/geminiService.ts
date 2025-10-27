
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI assistant features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const askExportAssistant = async (query: string, productName: string): Promise<string> => {
  if (!API_KEY) {
    return "The AI assistant is currently unavailable. Please configure the API key.";
  }
  
  try {
    const prompt = `You are an expert export assistant for a Pakistani company called "PakProduce Exports".
    A customer is asking a question about exporting "${productName}". 
    The customer's question is: "${query}"

    Provide a concise, helpful, and professional answer. Do not use markdown.
    If the question is about pricing or specific shipping quotes, explain that a formal quote will be provided by the sales team after they submit their inquiry form.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    throw new Error("Failed to get a response from the AI assistant.");
  }
};
