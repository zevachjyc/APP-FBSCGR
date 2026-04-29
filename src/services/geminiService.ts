import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function analyzeProcessData(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "Eres el Asistente de IA del Fondo de Bienestar Social (FBS). Tu objetivo es ayudar a gestionar procesos de bienestar, créditos y salud para funcionarios de la Contraloría. Responde en español profesional, siguiendo las directivas de eficiencia administrativa y Cero Papel."
      }
    });

    return response.text || "Lo siento, no pude procesar la consulta.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error al conectar con la IA de bienestar.";
  }
}
