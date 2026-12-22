"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  KeyRound,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  DEFAULT_GEMINI_MODEL,
  GEMINI_MODELS,
  STORAGE_KEY_API,
  STORAGE_KEY_MODEL,
  extractFieldsFromRomanized,
  formalizeNivedanBody,
  formatGeminiError,
} from "@/lib/gemini-copilot";
import { UI_COPY, t } from "@/lib/i18n";
import type { FormValues, Procedure } from "@/lib/types";

interface GeminiCopilotBoxProps {
  procedure: Procedure;
  currentValues: FormValues;
  customBody: string | null;
  onApplyFields: (extracted: Record<string, string>) => void;
  onApplyCustomBody: (body: string) => void;
  onClearCustomBody: () => void;
}

export function GeminiCopilotBox({
  procedure,
  currentValues,
  customBody,
  onApplyFields,
  onApplyCustomBody,
  onClearCustomBody,
}: GeminiCopilotBoxProps) {
  const { locale } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [savedKey, setSavedKey] = useState("");
  const [model, setModel] = useState<string>(DEFAULT_GEMINI_MODEL);
  const [romanized, setRomanized] = useState("");
  const [loadingAction, setLoadingAction] = useState<"fields" | "body" | null>(
    null
  );
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const k = window.localStorage.getItem(STORAGE_KEY_API) ?? "";
        const m =
          window.localStorage.getItem(STORAGE_KEY_MODEL) ?? DEFAULT_GEMINI_MODEL;
        setSavedKey(k);
        setApiKeyInput(k);
        setModel(m);
      } catch {
        // Ignore storage access errors
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSaveKey = () => {
    const trimmed = apiKeyInput.trim();
    if (!trimmed) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid Gemini API key before saving.",
      });
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY_API, trimmed);
      window.localStorage.setItem(STORAGE_KEY_MODEL, model);
      setSavedKey(trimmed);
      setStatusMessage({
        type: "success",
        text: "API key saved locally in your browser.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Could not access localStorage in this browser.",
      });
    }
  };

  const handleClearKey = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY_API);
    } catch {
      // Ignore
    }
    setSavedKey("");
    setApiKeyInput("");
    setStatusMessage({
      type: "success",
      text: "API key cleared from your browser.",
    });
  };

  const handleModelChange = (nextModel: string) => {
    setModel(nextModel);
    try {
      window.localStorage.setItem(STORAGE_KEY_MODEL, nextModel);
    } catch {
      // Ignore
    }
  };

  const activeKey = savedKey || apiKeyInput.trim();

  const handleAutoFill = async () => {
    if (!activeKey) {
      setStatusMessage({
        type: "error",
        text: "Enter your Gemini API key first (or fill the form manually below).",
      });
      return;
    }
    if (!romanized.trim()) {
      setStatusMessage({
        type: "error",
        text: "Type a short Romanized Nepali or English description first.",
      });
      return;
    }
    setLoadingAction("fields");
    setStatusMessage(null);
    try {
      const extracted = await extractFieldsFromRomanized({
        apiKey: activeKey,
        model,
        romanizedInput: romanized,
        procedure,
      });
      const count = Object.keys(extracted).length;
      if (count === 0) {
        setStatusMessage({
          type: "error",
          text: "No matching fields were found in that text. Try including names, ward number, or plot details.",
        });
      } else {
        onApplyFields(extracted);
        setStatusMessage({
          type: "success",
          text: `Auto-filled ${count} field${count > 1 ? "s" : ""} in Nepali Unicode.`,
        });
      }
    } catch (err) {
      setStatusMessage({ type: "error", text: formatGeminiError(err) });
    } finally {
      setLoadingAction(null);
    }
  };

  const handleFormalizeBody = async () => {
    if (!activeKey) {
      setStatusMessage({
        type: "error",
        text: "Enter your Gemini API key first (or use the deterministic template below).",
      });
      return;
    }
    if (!romanized.trim()) {
      setStatusMessage({
        type: "error",
        text: "Type a short Romanized Nepali or English description first.",
      });
      return;
    }
    setLoadingAction("body");
    setStatusMessage(null);
    try {
      const formalBody = await formalizeNivedanBody({
        apiKey: activeKey,
        model,
        romanizedInput: romanized,
        procedure,
        currentValues,
      });
      onApplyCustomBody(formalBody);
      setStatusMessage({
        type: "success",
        text: "Formal Nepali body generated and applied to the A4 preview.",
      });
    } catch (err) {
      setStatusMessage({ type: "error", text: formatGeminiError(err) });
    } finally {
      setLoadingAction(null);
    }
  };

  const exampleText = procedure.aiExample
    ? t(procedure.aiExample, locale)
    : "malai wada bata char killa pramanit nikalnu cha";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-subtle/50 rounded-xl cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy-tint text-navy-text">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-ink">
              {t(UI_COPY.aiToggleTitle, locale)}
            </div>
            <div className="text-[11px] text-ink-muted">
              {savedKey
                ? locale === "en"
                  ? "API key configured locally · Click to open"
                  : "API Key सुरक्षित छ · खोल्न क्लिक गर्नुहोस्"
                : locale === "en"
                ? "Optional · Works 100% offline without a key"
                : "ऐच्छिक · बिना की पनि १००% काम गर्छ"}
            </div>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-ink-muted" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted" />
        )}
      </button>

      {expanded && (
        <div className="space-y-4 border-t border-stone-border px-4 pb-4 pt-3.5">
          {/* Privacy Assurance */}
          <div className="flex items-start gap-2 rounded-lg bg-verified-tint px-3 py-2 text-xs leading-relaxed text-verified">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{t(UI_COPY.aiPrivacy, locale)}</span>
          </div>

          {/* API Key & Model */}
          <div className="grid gap-3">
            <div>
              <label
                htmlFor="gemini-api-key"
                className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-ink"
              >
                <KeyRound className="h-3.5 w-3.5 text-ink-muted" />
                Gemini API Key
              </label>
              <div className="flex gap-2">
                <input
                  id="gemini-api-key"
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder={t(UI_COPY.aiKeyPlaceholder, locale)}
                  autoComplete="off"
                  className="h-9 min-w-0 flex-1 rounded-lg border border-stone-strong bg-paper px-3 text-xs text-ink placeholder:text-ink-muted/70 focus:border-navy focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveKey}
                  className="h-9 shrink-0 rounded-lg bg-navy px-3 text-xs font-semibold text-white transition-colors hover:bg-navy/90 cursor-pointer"
                >
                  {t(UI_COPY.aiSaveKey, locale)}
                </button>
                {savedKey && (
                  <button
                    type="button"
                    onClick={handleClearKey}
                    aria-label={t(UI_COPY.aiClearKey, locale)}
                    title={t(UI_COPY.aiClearKey, locale)}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-stone-border text-ink-muted transition-colors hover:bg-crimson-tint hover:text-crimson cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="gemini-model"
                className="mb-1 block text-xs font-semibold text-ink"
              >
                Model
              </label>
              <select
                id="gemini-model"
                value={model}
                onChange={(e) => handleModelChange(e.target.value)}
                className="h-9 w-full rounded-lg border border-stone-strong bg-paper px-2.5 text-xs text-ink focus:border-navy focus:outline-none"
              >
                {GEMINI_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Romanized Nepali Prompt Input */}
          <div>
            <label
              htmlFor="romanized-input"
              className="mb-1 block text-xs font-semibold text-ink"
            >
              {locale === "en"
                ? "Describe in Romanized Nepali or English"
                : "रोमन नेपाली वा अंग्रेजीमा विवरण लेख्नुहोस्"}
            </label>
            <textarea
              id="romanized-input"
              rows={3}
              value={romanized}
              onChange={(e) => setRomanized(e.target.value)}
              placeholder={t(UI_COPY.aiPromptPlaceholder, locale)}
              className="w-full rounded-lg border border-stone-strong bg-paper p-2.5 text-xs leading-relaxed text-ink placeholder:text-ink-muted/70 focus:border-navy focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setRomanized(exampleText)}
              className="mt-1 text-left text-[11px] font-medium text-navy-text underline-offset-2 hover:underline cursor-pointer"
            >
              {locale === "en" ? "Use example:" : "उदाहरण प्रयोग गर्नुहोस्:"}{" "}
              &ldquo;{exampleText}&rdquo;
            </button>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={loadingAction !== null}
              onClick={handleAutoFill}
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy/30 bg-navy-tint px-3 py-2 text-xs font-semibold text-navy-text transition-colors hover:bg-navy hover:text-white disabled:opacity-60 cursor-pointer"
            >
              {loadingAction === "fields" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Wand2 className="h-3.5 w-3.5" />
              )}
              {t(UI_COPY.aiAutoFill, locale)}
            </button>
            <button
              type="button"
              disabled={loadingAction !== null}
              onClick={handleFormalizeBody}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy/90 disabled:opacity-60 cursor-pointer"
            >
              {loadingAction === "body" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              {t(UI_COPY.aiFormalize, locale)}
            </button>
          </div>

          {customBody && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-navy/20 bg-navy-tint/60 px-3 py-2 text-xs">
              <span className="font-medium text-navy-text">
                {t(UI_COPY.aiCustomActive, locale)}
              </span>
              <button
                type="button"
                onClick={onClearCustomBody}
                className="inline-flex items-center gap-1 font-semibold text-crimson-text hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                {t(UI_COPY.aiRestoreTemplate, locale)}
              </button>
            </div>
          )}

          {statusMessage && (
            <div
              role="alert"
              className={`rounded-lg px-3 py-2 text-xs leading-relaxed ${
                statusMessage.type === "error"
                  ? "bg-crimson-tint text-crimson-text"
                  : "bg-verified-tint text-verified"
              }`}
            >
              {statusMessage.text}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
