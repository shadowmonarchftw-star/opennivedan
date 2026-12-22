import { GoogleGenAI } from "@google/genai";
import type { FormValues, Procedure } from "./types";

export const STORAGE_KEY_API = "opennivedan:gemini_api_key";
export const STORAGE_KEY_MODEL = "opennivedan:gemini_model";

export const GEMINI_MODELS = [
  { id: "gemini-4-helium", label: "Gemini 4 Helium (Fast & Recommended)" },
  { id: "gemini-4-neon", label: "Gemini 4 Neon (Higher Reasoning)" },
  { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash (Legacy Fallback)" },
] as const;

export const DEFAULT_GEMINI_MODEL = "gemini-4-helium";

function stripCodeFences(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json|text|markdown)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

export function formatGeminiError(err: unknown): string {
  if (err instanceof Error) {
    const msg = err.message || "";
    if (/401|403|api[_\s-]*key|permission/i.test(msg)) {
      return "Invalid or unauthorized API key. Please check your Gemini API key in Google AI Studio.";
    }
    if (/404|not found|model/i.test(msg)) {
      return "The selected model is not available for your API key. Try switching to another model (e.g., Gemini 2.5 Flash or Gemini 4 Helium).";
    }
    if (/429|quota|rate/i.test(msg)) {
      return "Rate limit or quota reached for this API key. Wait a moment and try again.";
    }
    return msg;
  }
  return "Unable to reach Gemini API. Please verify your internet connection and API key.";
}

export async function formalizeNivedanBody(params: {
  apiKey: string;
  model: string;
  romanizedInput: string;
  procedure: Procedure;
  currentValues: FormValues;
}): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: params.apiKey });

  const contextFields: Record<string, string> = {};
  for (const field of params.procedure.fields) {
    if (field.type !== "repeater") {
      const val = params.currentValues[field.name];
      if (typeof val === "string" && val.trim()) {
        contextFields[field.name] = val.trim();
      }
    }
  }

  const prompt = `You are an expert Nepali government administrative drafter (लेखापढी विज्ञ).
Convert the citizen's casual Romanized Nepali (or English) request into authentic, formal Nepali Unicode official letter body paragraphs suitable for a Government of Nepal ${params.procedure.layout === "agreement" ? "Agreement (सम्झौता पत्र)" : "Application / Nivedan (निवेदन)"}.

Procedure: ${params.procedure.title.ne} (${params.procedure.title.en})
Known form details (use exact values when relevant, do NOT invent fake numbers):
${JSON.stringify(contextFields, null, 2)}

Citizen's request:
"${params.romanizedInput}"

Rules:
- Output ONLY the body paragraphs in pure Devanagari Unicode Nepali (no header, no date, no recipient, no subject, no signature, no markdown, no English commentary).
- For Nivedan applications, begin formally with "उपरोक्त सम्बन्धमा..." and end with "...श्रीमान् समक्ष सादर अनुरोध गर्दछु ।".
- For Agreements, draft concise numbered formal clauses (१., २., ३., ...).
- Use authentic Nepali official terminology (तपसिल बमोजिम, नियमानुसार, संलग्न, व्यहोरा).
- Use Nepali purna biram (।) instead of periods.`;

  const response = await ai.models.generateContent({
    model: params.model,
    contents: prompt,
  });

  const text = stripCodeFences(response.text ?? "");
  if (!text) {
    throw new Error("Model returned an empty response. Please try again.");
  }
  return text;
}

export async function extractFieldsFromRomanized(params: {
  apiKey: string;
  model: string;
  romanizedInput: string;
  procedure: Procedure;
}): Promise<Record<string, string>> {
  const ai = new GoogleGenAI({ apiKey: params.apiKey });

  const schemaFields = params.procedure.fields
    .filter((f) => f.type !== "repeater")
    .map((f) => ({
      name: f.name,
      label_en: f.label.en,
      label_ne: f.label.ne,
      options: f.options?.map((o) => o.value),
    }));

  const prompt = `Extract any details mentioned in the citizen's Romanized Nepali or English text and transliterate/format them into proper Devanagari Unicode Nepali values matching these form field names.

Form schema:
${JSON.stringify(schemaFields, null, 2)}

Citizen input:
"${params.romanizedInput}"

Rules:
- Return ONLY a valid JSON object mapping field "name" -> Devanagari Unicode string value.
- Convert digits to Nepali digits (०-९) where natural (ward numbers, kitta numbers, rent amounts).
- For fields with "options", pick the exact matching option string if clearly implied.
- OMIT any field not explicitly mentioned or clearly implied by the citizen's text. Do NOT hallucinate names or numbers.`;

  const response = await ai.models.generateContent({
    model: params.model,
    contents: prompt,
  });

  const cleaned = stripCodeFences(response.text ?? "");
  const parsed = JSON.parse(cleaned);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Could not parse structured fields from AI response.");
  }

  const validNames = new Set(schemaFields.map((f) => f.name));
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(parsed)) {
    if (validNames.has(key) && typeof value === "string" && value.trim()) {
      result[key] = value.trim();
    }
  }
  return result;
}
