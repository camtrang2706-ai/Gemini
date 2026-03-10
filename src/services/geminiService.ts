import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getFunkyDecorTip(lang: 'EN' | 'VN') {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, funky, and inspiring home decor tip for someone living in ${lang === 'EN' ? 'Da Nang, Vietnam' : 'Đà Nẵng, Việt Nam'}. 
      The tone should be playful, modern, and "zesty". 
      Keep it under 30 words. 
      Return only the tip text in ${lang === 'EN' ? 'English' : 'Vietnamese'}.`,
    });
    return response.text;
  } catch (error) {
    console.error("Failed to generate decor tip:", error);
    return lang === 'EN' 
      ? "Add a splash of neon to your balcony for that ultimate Da Nang vibe!" 
      : "Thêm chút màu neon cho ban công để cảm nhận trọn vẹn vibe Đà Nẵng nhé!";
  }
}
