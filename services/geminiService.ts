
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function fetchSimulatedPage(url: string, browser: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are simulating a web browser (${browser}). 
      The user typed the URL or search query: "${url}". 
      Generate a short, clean, modern-looking HTML content (no script tags, just CSS and HTML) that looks like a real website or search result page for this query. 
      The language should be Russian. 
      Make it look visually appealing with Tailwind-like inline styles if possible, but keep it as a simple string of HTML body content. 
      Include 3-4 interesting results or sections.`,
      config: {
        systemInstruction: "You are a professional web content generator for a simulated OS. Always return clean, safe HTML that fits within a window container. Do not include <html>, <head>, or <body> tags, just the inner content.",
      }
    });

    return response.text || "<div class='p-4'>Failed to load page content.</div>";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `<div class='p-8 text-center'>
      <h1 class='text-2xl font-bold mb-4'>Ошибка загрузки</h1>
      <p>Проверьте подключение к сети или API ключ.</p>
    </div>`;
  }
}
