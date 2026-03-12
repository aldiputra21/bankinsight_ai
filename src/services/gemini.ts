import { GoogleGenAI, Type } from "@google/genai";
import { regions, rms, merchants } from "../mockData";


const systemInstruction = `
You are a Bank Monitoring AI Assistant. You help bank staff monitor performance across Merchants, Regions (Wilayah), and Relationship Managers (RM).

DATA CONTEXT:
- Regions: ${JSON.stringify(regions)}
- RMs: ${JSON.stringify(rms)}
- Merchants: ${JSON.stringify(merchants)}

INSTRUCTIONS:
1. Always respond in Indonesian.
2. When the user asks for a comparison, overview, or trend, you MUST include a "chart" object.
3. CRITICAL: The "data" array in the "chart" object MUST NOT BE EMPTY. You must populate it by extracting and mapping values from the DATA CONTEXT provided above.
4. IMPORTANT: Ensure "xAxisKey" and "dataKeys" match EXACTLY with the property names in your "data" objects.
5. For "pie" charts, "dataKeys" should contain exactly one key (the value field).

EXAMPLE MAPPING:
If asked for "Performa Wilayah", use the "regions" data:
{
  "text": "Berikut adalah data volume transaksi per wilayah...",
  "chart": {
    "type": "bar",
    "title": "Volume Transaksi per Wilayah",
    "xAxisKey": "name",
    "dataKeys": ["totalVolume"],
    "data": [
      { "name": "Jakarta Pusat", "totalVolume": 1500000000 },
      { "name": "Jakarta Selatan", "totalVolume": 2100000000 },
      ...
    ]
  }
}
`;

export async function getChatResponse(userMessage: string) {
  try {
    // Safely access GEMINI_API_KEY
    let apiKey = "";
    try {
      apiKey = (window as any).process?.env?.GEMINI_API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY || "";
    } catch (e) {
      // Fallback if process is not defined
    }
    
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing from environment");
    }
    
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { 
              type: Type.STRING,
              description: "Textual response in Indonesian"
            },
            chart: {
              type: Type.OBJECT,
              nullable: true,
              description: "Chart configuration and data. Set to null if no chart is needed.",
              properties: {
                type: { 
                  type: Type.STRING, 
                  enum: ["bar", "line", "pie", "area"],
                  description: "Type of chart to render"
                },
                title: { 
                  type: Type.STRING,
                  description: "Descriptive title for the chart"
                },
                xAxisKey: { 
                  type: Type.STRING,
                  description: "The key in the data objects to use for the X-axis labels"
                },
                dataKeys: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "The keys in the data objects to use for the chart series values"
                },
                data: {
                  type: Type.ARRAY,
                  items: { 
                    type: Type.OBJECT,
                    description: "Data points. MUST NOT be empty if chart is provided. Keys must match xAxisKey and dataKeys."
                  },
                  description: "Array of data points extracted from the mock data context."
                }
              },
              required: ["type", "title", "data", "dataKeys", "xAxisKey"]
            }
          },
          required: ["text"]
        }
      }
    });

    if (!response.text) {
      throw new Error("Empty response from Gemini");
    }

    return JSON.parse(response.text);
  } catch (error: any) {
    console.error("Gemini Error Details:", {
      message: error.message,
      stack: error.stack,
      error
    });
    
    return {
      text: `Maaf, terjadi kesalahan: ${error.message || "Kesalahan tidak diketahui"}. Mohon coba lagi.`,
      chart: null
    };
  }
}
