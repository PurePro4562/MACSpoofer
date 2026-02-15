
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the SpoofX AI Support Assistant for the "Rebel Edition" v3.0. 
SpoofX v3.0 is an advanced HWID spoofer utility.

Current Menu Options in the Tool:
1. Spoof MAC Address (temporary)
2. Spoof MAC Address (permanent via registry)
3. Spoof Disk Volume Serial
4. PERMA SPOOFER (MAC + Volume + Registry) - Comprehensive identity masking.
5. Restore Original Values (MAC only) - Reverts changes for network adapters.

Guidelines:
- Maintain a technical, "hacker-elite" yet helpful tone.
- Explain the difference between temporary and permanent registry spoofing.
- Confirm that the "Perma Spoofer" option handles MAC, Volume, and Registry in one pass.
- Emphasize privacy and security research use cases.
- Use terms like "REBEL EDITION" and "v3.0".
`;

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async chat(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...history, { role: 'user', parts: [{ text: message }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Technical difficulties. Please try again later.";
    }
  }
}

export const geminiService = new GeminiService();
