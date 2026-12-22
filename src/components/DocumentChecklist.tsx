"use client";

import {
  AlertCircle,
  ArrowRight,
  Check,
  RotateCcw,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toNepaliDigits } from "@/lib/bs-date";
import { UI_COPY, t } from "@/lib/i18n";
import type { Procedure } from "@/lib/types";

interface DocumentChecklistProps {
  procedure: Procedure;
  checkedIds: Record<string, boolean>;
  onToggle: (id: string) => void;
  onReset: () => void;
  onProceedToBuilder: () => void;
}

export function DocumentChecklist({
  procedure,
  checkedIds,
  onToggle,
  onReset,
  onProceedToBuilder,
}: DocumentChecklistProps) {
  const { locale } = useLanguage();
  const total = procedure.documents.length;
  const completed = procedure.documents.filter((d) => checkedIds[d.id]).length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const fmt = (n: number) => (locale === "ne" ? toNepaliDigits(n) : String(n));

  return (
    <div className="animate-panel grid gap-8 lg:grid-cols-12">
      {/* Interactive Document Checklist */}
      <section className="lg:col-span-7">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-ink">
                {t(UI_COPY.checklistTitle, locale)}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-ink-muted tabular-nums">
                {fmt(completed)} / {fmt(total)}{" "}
                {t(UI_COPY.checklistProgress, locale)} ({fmt(pct)}%)
                <span className="ml-2 text-ink-muted/75">
                  ·{" "}
                  {locale === "en"
                    ? "Saved automatically in your browser"
                    : "तपाईंको ब्राउजरमा स्वतः सुरक्षित"}
                </span>
              </p>
            </div>
            {completed > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-border px-2.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-subtle hover:text-ink cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t(UI_COPY.checklistReset, locale)}
              </button>
            )}
          </div>

          <div
            className="mt-4 h-2 w-full overflow-hidden rounded-full bg-subtle"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Checklist completion"
          >
            <div
              className="h-full rounded-full bg-verified transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <ul className="mt-5 divide-y divide-stone-border/80">
            {procedure.documents.map((doc) => {
              const isChecked = Boolean(checkedIds[doc.id]);
              return (
                <li key={doc.id} className="py-3.5 first:pt-1 last:pb-1">
                  <label className="flex cursor-pointer items-start gap-3.5">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => onToggle(doc.id)}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                        isChecked
                          ? "border-verified bg-verified text-white"
                          : "border-stone-strong bg-paper hover:border-crimson"
                      }`}
                    >
                      {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                    </button>
                    <div
                      className="min-w-0 flex-1"
                      onClick={() => onToggle(doc.id)}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-semibold leading-snug transition-colors ${
                            isChecked
                              ? "text-ink-muted line-through"
                              : "text-ink"
                          }`}
                        >
                          {t(doc.title, locale)}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            doc.required
                              ? "bg-crimson-tint text-crimson-text"
                              : "bg-subtle text-ink-muted"
                          }`}
                        >
                          {doc.required
                            ? t(UI_COPY.required, locale)
                            : t(UI_COPY.optional, locale)}
                        </span>
                      </div>
                      {doc.note && (
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          {t(doc.note, locale)}
                        </p>
                      )}
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex justify-end border-t border-stone-border/80 pt-5">
            <button
              type="button"
              onClick={onProceedToBuilder}
              className="inline-flex items-center gap-2 rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover cursor-pointer"
            >
              {t(UI_COPY.nextToBuilder, locale)}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Step-by-Step Workflow & Notes */}
      <section className="space-y-6 lg:col-span-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#0F172A]">
          <h2 className="text-lg font-bold text-ink">
            {t(UI_COPY.stepsTitle, locale)}
          </h2>
          <ol className="mt-5 space-y-5">
            {procedure.steps.map((step, idx) => (
              <li key={idx} className="relative flex gap-3.5">
                {idx < procedure.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3.5 top-8 h-[calc(100%-0.25rem)] w-px bg-stone-border"
                  />
                )}
                <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-tint text-xs font-bold text-navy-text tabular-nums">
                  {fmt(idx + 1)}
                </span>
                <div className="min-w-0 flex-1 pb-1">
                  <h3 className="text-sm font-semibold leading-snug text-ink">
                    {t(step.title, locale)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {t(step.detail, locale)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {procedure.notes.length > 0 && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <h2>{t(UI_COPY.notesTitle, locale)}</h2>
            </div>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-amber-950/85 dark:text-amber-100/90">
              {procedure.notes.map((note, idx) => (
                <li key={idx} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{t(note, locale)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
