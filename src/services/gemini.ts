import { GoogleGenAI, Type } from "@google/genai";
import { Product, AdIdea, ProductAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const geminiService = {
  async findWinningProducts(keyword: string, niche: string): Promise<Product[]> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Find 8 winning dropshipping products for the Pakistan market related to keyword: "${keyword}" and niche: "${niche}". Return as JSON array of objects with fields: id, name, demandLevel (Low/Medium/High/Viral), competitionLevel (Low/Medium/High), estimatedSellingPrice (in PKR), costPrice (in PKR), profitMargin (%), description, tags (array).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              demandLevel: { type: Type.STRING, enum: ["Low", "Medium", "High", "Viral"] },
              competitionLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
              estimatedSellingPrice: { type: Type.NUMBER },
              costPrice: { type: Type.NUMBER },
              profitMargin: { type: Type.NUMBER },
              description: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["id", "name", "demandLevel", "competitionLevel", "estimatedSellingPrice", "costPrice", "profitMargin", "description", "tags"],
          },
        },
      },
    });

    try {
      return JSON.parse(response.text || "[]");
    } catch (e) {
      console.error("Failed to parse AI response", e);
      return [];
    }
  },

  async analyzeProduct(input: string): Promise<ProductAnalysis | null> {
    const isUrl = input.startsWith("http://") || input.startsWith("https://");
    const prompt = isUrl 
      ? `Analyze the product at this URL: ${input} for the Pakistan dropshipping market. Provide cost price (PKR), selling price (PKR), profit margin (%), audience targeting, difficulty level (Easy/Medium/Hard), and market insights. Return as JSON.`
      : `Analyze the product "${input}" for the Pakistan dropshipping market. Provide cost price (PKR), selling price (PKR), profit margin (%), audience targeting, difficulty level (Easy/Medium/Hard), and market insights. Return as JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: isUrl ? [{ urlContext: {} }] : undefined,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: { type: Type.STRING },
            costPrice: { type: Type.NUMBER },
            sellingPrice: { type: Type.NUMBER },
            profitMargin: { type: Type.NUMBER },
            audienceTargeting: { type: Type.STRING },
            difficultyLevel: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
            marketInsights: { type: Type.STRING },
          },
          required: ["productName", "costPrice", "sellingPrice", "profitMargin", "audienceTargeting", "difficultyLevel", "marketInsights"],
        },
      },
    });

    try {
      return JSON.parse(response.text || "null");
    } catch (e) {
      console.error("Failed to parse AI response", e);
      return null;
    }
  },

  async generateAdIdeas(productName: string): Promise<AdIdea | null> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ad ideas for the product "${productName}" targeting the Pakistani audience. Provide a TikTok ad hook, Facebook ad copy, video idea, and a scroll-stopping headline. Return as JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tiktokHook: { type: Type.STRING },
            facebookCopy: { type: Type.STRING },
            videoIdea: { type: Type.STRING },
            headline: { type: Type.STRING },
          },
          required: ["tiktokHook", "facebookCopy", "videoIdea", "headline"],
        },
      },
    });

    try {
      return JSON.parse(response.text || "null");
    } catch (e) {
      console.error("Failed to parse AI response", e);
      return null;
    }
  },

  async generateProductImage(productName: string): Promise<string | null> {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            text: `High-end professional e-commerce studio photography of ${productName}. 
            The product is centered, perfectly in focus, with soft cinematic studio lighting. 
            Clean, solid white background (#FFFFFF). 
            Ultra-sharp details, 8k resolution, commercial advertising style. 
            No watermarks, no text, no distracting shadows.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  },
};
