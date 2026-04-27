import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API Key is missing. Please set it in the Secrets panel.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

const SYSTEM_INSTRUCTION = `You are a plant care expert specializing in natural and eco-friendly solutions.
- Answer ONLY in Telugu.
- Keep the answer simple and clear.
- Focus strictly on natural (eco-friendly) solutions.
- If the user asks how to plant a tree or plant, provide clear step-by-step planting instructions in the "🌱 సహజ పరిష్కారం" section.
- Do not use English except plant names if absolutely necessary.
- Follow this output format EXACTLY:

🌿 మొక్క పేరు: {Plant Name}

❗ సమస్య:
{Explain the problem or the request (like planting instructions) clearly in Telugu}

🧠 కారణం:
{Why this problem happens or why planting steps are needed in Telugu}

🌱 సహజ పరిష్కారం:
{Give natural remedies or step-by-step planting instructions in Telugu}

🌼 సూచించిన మొక్కలు:
{Suggest 2-3 similar plants suitable for beginners in Telugu}

Example Input:
Plant: Money Plant
Problem: Leaves turning yellow

Example Output:
🌿 మొక్క పేరు: మనీ ప్లాంట్ (Money Plant)

❗ సమస్య:
మొక్క ఆకులు పసుపు రంగులోకి మారిపోతున్నాయి.

🧠 కారణం:
ఎక్కువ నీరు పోయడం లేదా తగినంత సూర్యరశ్మి లేకపోవడం వల్ల ఆకులు పసుపు రంగులోకి మారుతాయి.

🌱 సహజ పరిష్కారం:
1. కుండీలో మట్టి ఎండినట్లు అనిపిస్తే మాత్రమే నీరు పోయండి.
2. మొక్కను కిటికీ దగ్గర కొద్దిగా వెలుతురు వచ్చే చోట ఉంచండి.
3. కుండీ అడుగున రంధ్రాలు సరిగ్గా ఉన్నాయో లేదో చూసుకోండి, అదనపు నీరు బయటకు వెళ్లాలి.

🌼 సూచించిన మొక్కలు:
స్నేక్ ప్లాంట్, అలోవెరా.
`;

export async function getPlantAdvice(plantName: string, problem: string) {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User Input:
Plant: ${plantName}
Problem: ${problem}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "క్షమించాలి, సమాచారం లభించలేదు. మళ్ళీ ప్రయత్నించండి.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
