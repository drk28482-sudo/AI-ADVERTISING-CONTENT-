import { GoogleGenAI, Type } from "@google/genai";
import { AdRequest, GeneratedAd } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAdCopies = async (request: AdRequest): Promise<GeneratedAd[]> => {
  const prompt = `
    Act as a world-class marketing copywriter. 
    Create 3 distinct, high-quality advertisement copies for the following product:
    
    Product Name: ${request.productName}
    Business Category: ${request.category}
    Target Audience: ${request.targetAudience}
    Platform: ${request.platform} (Optimize length and style for this platform)
    Tone: ${request.tone}
    Language: ${request.language}
    
    Requirements:
    1. Catchy headline suitable for the platform.
    2. Persuasive body text that highlights benefits.
    3. Strong Call-to-Action (CTA).
    4. 100% original content.
    5. If the platform is Instagram, Twitter, or LinkedIn, include 3-5 relevant hashtags in the output.
    
    Output must be a JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              body: { type: Type.STRING },
              cta: { type: Type.STRING },
              hashtags: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["headline", "body", "cta"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedAd[];
    }
    return [];
  } catch (error) {
    console.error("Error generating ads:", error);
    throw new Error("Failed to generate ad copies. Please check your API key and try again.");
  }
};