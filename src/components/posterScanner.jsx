import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyAMbblH0xz9Bznf9zT0Zvy2aIRp-TFr_8Q", // safer than hardcoding
});

// Helper: fetch image and encode to base64
async function urlToGenerativePart(url, mimeType = "image/png") {
  const response = await fetch(url);
  const blob = await response.blob();
  const arrayBuffer = await blob.arrayBuffer();
  const base64 = btoa(
    new Uint8Array(arrayBuffer).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ""
    )
  );
  return { inlineData: { data: base64, mimeType } };
}

export async function posterScanner(imageUrl) {
  const currentYear = new Date().getFullYear();

  const prompt = `
  Analyze this festival poster. 
  Keep all extracted fields in the same LANGUAGE as the poster, except for the date.
 
  For the date field:
  - First, find the day and month from the poster text.
  - Map the month name to its numeric equivalent, whether it's in Greek or English (e.g., "Ιουλίου" -> 07, "July" -> 07, "August" -> 08).
  - The poster may not have a year. If the year is missing, use ${currentYear}.
  - Combine the extracted day, month, and year into the "DD-MM-YYYY" format.

  For the category field:
  - Choose **exactly one** of the following categories:
    1. Πανηγύρια
    2. Ήθη & Έθιμα
    3. Γλέντια & Εκδηλώσεις συλλόγων
    4. Στέκια με ζωντανή μουσική
  - Always pick the one that best fits the poster, never invent a new category.

  Return ONLY a JSON object:
  {
    "title": "The main title of the event",
    "description": "Short description incl. artists/type",
    "date": "DD-MM-YYYY",
    "time": "HH:MM (24h)",
    "location": "Venue/address",
    "link": "URL if present else ''",
    "category": "One of the 4 categories above"
  }
  `;

  try {
    const imagePart = await urlToGenerativePart(imageUrl);

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-001",
      
      contents: [prompt, imagePart],
    });

    const text = response.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const raw = text.replace(/```json|```/g, "").trim();

    return JSON.parse(raw);
  } catch (err) {
    console.error("Gemini parsing failed:", err);
    throw new Error("Failed to parse festival data from poster.");
  }
}
