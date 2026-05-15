import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenAI({ apiKey: apiKey! });

export async function analyzeSpecies(imageBase64: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Analyze this image of a plant/tree/animal from a Sacred Grove in Karnataka. 
  Provide the following in JSON format:
  {
    "speciesName": "string",
    "scientificName": "string",
    "medicinalUses": "string",
    "conservationStatus": "string",
    "ecologicalImportance": "string",
    "traditionalSignificance": "string",
    "confidenceScore": number (0-100)
  }`;

  try {
    const response = await genAI.models.generateContent({
      model: model,
      contents: [
        {
          parts: [
            { text: prompt },
            { inlineData: { data: imageBase64, mimeType: "image/jpeg" } }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error analyzing species:", error);
    throw error;
  }
}

export async function getStoryForGrove(groveName: string, theme: string) {
  const model = "gemini-3-flash-preview";
  const prompt = `Tell a short, educational, and respectful story or legend about a Sacred Grove named "${groveName}" in Karnataka, focusing on the theme of "${theme}". 
  Include both traditional folklore and ecological wisdom. Output as Markdown.`;

  try {
    const response = await genAI.models.generateContent({
      model: model,
      contents: [{ parts: [{ text: prompt }] }]
    });
    return response.text;
  } catch (error) {
    console.error("Error generating story:", error);
    throw error;
  }
}
