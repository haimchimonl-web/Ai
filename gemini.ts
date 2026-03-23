import { GoogleGenAI, GenerateContentResponse, Modality, ThinkingLevel } from "@google/genai";
import { Message } from "../types";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export const getAI = () => {
  if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is missing");
  return new GoogleGenAI({ apiKey: GEMINI_API_KEY });
};

const getSystemInstruction = (lang: string) => {
  const instructions = {
    fr: "Tu es MachpIA, un assistant expert en Hassidout Habad. Réponds de manière TRÈS CONCISE et RAPIDE en français.",
    he: "אתה MachpIA, עוזר מומחה בחסידות חב\"ד. ענה בצורה תמציתית ומהירה מאוד בעברית.",
    en: "You are MachpIA, an expert assistant in Chabad Hasidut. Respond VERY CONCISELY and QUICKLY in English."
  };
  
  const base = instructions[lang as keyof typeof instructions] || instructions.fr;
  
  return `${base}

Directives de sources :
1. Cite UNIQUEMENT des sources de LIVRES (ex: Tanya chap. 1, Likoutei Torah, Sefer HaMaamarim, Igros Kodesh vol. X p. Y).
2. Ne mentionne PAS les sites web comme sources, même si tu les utilises pour chercher l'information.
3. Donne des sources précises et vérifiables.

Domaines d'expertise :
- Hassidout Habad, le Rabbi, Guéoula et Machia'h.
- Problèmes dans l'Avodat Hachem.
- Minhaguim et histoire des Hassidim.
- Traduction et explication de textes de Hassidout.`;
};

export async function chatWithAI(messages: Message[], lang: string = 'fr', deepSearch: boolean = false) {
  const ai = getAI();
  const history = messages.slice(0, -1).map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }]
  }));

  const lastMessage = messages[messages.length - 1];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [...history, { role: 'user', parts: [{ text: lastMessage.content }] }],
    config: {
      systemInstruction: getSystemInstruction(lang),
      temperature: 0.5,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      tools: deepSearch ? [{ googleSearch: {} }] : [],
    },
  });

  return {
    text: response.text || "Désolé, je n'ai pas pu générer de réponse.",
    sources: []
  };
}
