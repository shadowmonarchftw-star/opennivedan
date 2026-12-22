"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowLeftRight,
  CalendarDays,
  Check,
  Copy,
  Languages,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  BS_YEARS,
  NEPALI_MONTHS,
  adToBS,
  bsToAD,
  formatADDate,
  formatADLong,
  formatBSDate,
  formatBSLong,
  getDaysInBSMonth,
  toNepaliDigits,
} from "@/lib/bs-date";
import {
  extractTrailingRomanWord,
  getNepaliCandidates,
  replaceTrailingWord,
  romanToNepali,
} from "@/lib/roman-nepali";

export function DateConverterTool() {
  const { locale } = useLanguage();
  const [adInput, setAdInput] = useState("2026-12-22");
  const [bsYear, setBsYear] = useState(2083);
  const [bsMonth, setBsMonth] = useState(9);
  const [bsDay, setBsDay] = useState(7);
  const [romanText, setRomanText] = useState(
    "malai wada bata char killa pramanit nikalnu cha, pani ra bato ko bibaran"
  );
  const [keepAcronyms, setKeepAcronyms] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const adToBsResult = useMemo(() => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(adInput);
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (Number.isNaN(d.getTime())) return null;
    const bs = adToBS(d);
    return {
      numericNe: formatBSDate(bs, true),
      numericEn: formatBSDate(bs, false),
      longNe: formatBSLong(bs, d),
    };
  }, [adInput]);

  const maxDaysInMonth = getDaysInBSMonth(bsYear, bsMonth);
  const safeDay = Math.min(bsDay, maxDaysInMonth);

  const bsToAdResult = useMemo(() => {
    const d = bsToAD(bsYear, bsMonth, safeDay);
    if (!d) return null;
    return {
      numeric: formatADDate(d),
      long: formatADLong(d),
    };
  }, [bsYear, bsMonth, safeDay]);

  const nepaliOutput = useMemo(
    () =>
      keepAcronyms
        ? romanToNepali(romanText)
        : romanToNepali(romanText.toLowerCase()),
    [romanText, keepAcronyms]
  );

  const activeWord = useMemo(
    () => extractTrailingRomanWord(romanText),
    [romanText]
  );
  const activeCandidates = useMemo(
    () => (activeWord ? getNepaliCandidates(activeWord, 5) : []),
    [activeWord]
  );

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSetToday = () => {
    const now = new Date();
    setAdInput(formatADDate(now));
    const bs = adToBS(now);
    setBsYear(bs.year);
    setBsMonth(bs.month);
    setBsDay(bs.day);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-crimson-text"
      >
        <ArrowLeft className="h-4 w-4" />
        {locale === "ne" ? "सबै सेवाहरू" : "All procedures"}
      </Link>

      <header className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {locale === "ne"
              ? "नेपाली नागरिक उपकरण (अफलाइन)"
              : "Nepal Civic Utilities (100% Offline)"}
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            {locale === "ne"
              ? "वि.सं. ↔ ई.सं. मिति रूपान्तरण र रोमन → नेपाली युनिकोड टाइपिङ — इन्टरनेट बिना नै काम गर्छ।"
              : "Convert Bikram Sambat (B.S.) ↔ Gregorian (A.D.) dates and transliterate Romanized Nepali into Unicode — works offline in your browser."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleSetToday}
          className="inline-flex items-center gap-1.5 rounded-lg border border-navy/30 bg-navy-tint px-3.5 py-2 text-xs font-semibold text-navy-text transition-colors hover:bg-navy hover:text-white cursor-pointer"
        >
          <CalendarDays className="h-3.5 w-3.5" />
          {locale === "ne" ? "आजको मिति राख्नुहोस्" : "Set Both to Today"}
        </button>
      </header>

      {/* Date Converters */}
      <section className="mt-7 grid gap-5 md:grid-cols-2">
        {/* A.D. -> B.S. */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <ArrowLeftRight className="h-4 w-4 text-crimson-text" />
            <h2>
              {locale === "ne"
                ? "ई.सं. (A.D.) → वि.सं. (B.S.)"
                : "English (A.D.) → Nepali (B.S.)"}
            </h2>
          </div>

          <div className="mt-4">
            <label
              htmlFor="ad-date-input"
              className="mb-1.5 block text-xs font-semibold text-ink-muted"
            >
              {locale === "ne" ? "अंग्रेजी मिति छान्नुहोस्" : "Select Gregorian Date (A.D.)"}
            </label>
            <input
              id="ad-date-input"
              type="date"
              value={adInput}
              onChange={(e) => setAdInput(e.target.value)}
              className="h-11 w-full rounded-lg border border-stone-strong bg-paper px-3 text-sm text-ink focus:border-crimson focus:outline-none"
            />
          </div>

          {adToBsResult && (
            <div className="mt-5 rounded-xl border border-stone-border bg-subtle/70 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-devanagari text-2xl font-bold text-ink tabular-nums">
                    {adToBsResult.numericNe}
                  </div>
                  <div className="font-devanagari mt-1 text-sm font-medium text-navy-text">
                    {adToBsResult.longNe}
                  </div>
                  <div className="mt-1 text-xs text-ink-muted tabular-nums">
                    ASCII: {adToBsResult.numericEn}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText("bs", adToBsResult.numericNe)}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-border bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-navy-tint hover:text-navy-text cursor-pointer"
                >
                  {copiedId === "bs" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-verified" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* B.S. -> A.D. */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <ArrowLeftRight className="h-4 w-4 text-navy-text" />
            <h2>
              {locale === "ne"
                ? "वि.सं. (B.S.) → ई.सं. (A.D.)"
                : "Nepali (B.S.) → English (A.D.)"}
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div>
              <label
                htmlFor="bs-year-sel"
                className="mb-1.5 block text-xs font-semibold text-ink-muted"
              >
                {locale === "ne" ? "साल" : "Year"}
              </label>
              <select
                id="bs-year-sel"
                value={bsYear}
                onChange={(e) => setBsYear(Number(e.target.value))}
                className="font-devanagari h-11 w-full rounded-lg border border-stone-strong bg-paper px-2.5 text-sm text-ink focus:border-navy focus:outline-none"
              >
                {BS_YEARS.map((y) => (
                  <option key={y} value={y}>
                    {toNepaliDigits(y)} ({y})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="bs-month-sel"
                className="mb-1.5 block text-xs font-semibold text-ink-muted"
              >
                {locale === "ne" ? "महिना" : "Month"}
              </label>
              <select
                id="bs-month-sel"
                value={bsMonth}
                onChange={(e) => setBsMonth(Number(e.target.value))}
                className="font-devanagari h-11 w-full rounded-lg border border-stone-strong bg-paper px-2 text-sm text-ink focus:border-navy focus:outline-none"
              >
                {NEPALI_MONTHS.map((m, idx) => (
                  <option key={m.en} value={idx + 1}>
                    {m.ne}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="bs-day-sel"
                className="mb-1.5 block text-xs font-semibold text-ink-muted"
              >
                {locale === "ne" ? "गते" : "Day"}
              </label>
              <select
                id="bs-day-sel"
                value={safeDay}
                onChange={(e) => setBsDay(Number(e.target.value))}
                className="font-devanagari h-11 w-full rounded-lg border border-stone-strong bg-paper px-2.5 text-sm text-ink focus:border-navy focus:outline-none"
              >
                {Array.from({ length: maxDaysInMonth }).map((_, idx) => (
                  <option key={idx + 1} value={idx + 1}>
                    {toNepaliDigits(idx + 1)} ({idx + 1})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {bsToAdResult && (
            <div className="mt-5 rounded-xl border border-stone-border bg-subtle/70 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-2xl font-bold text-ink tabular-nums">
                    {bsToAdResult.numeric}
                  </div>
                  <div className="mt-1 text-sm font-medium text-crimson-text">
                    {bsToAdResult.long}
                  </div>
                  <div className="mt-1 text-xs text-ink-muted">
                    {locale === "ne"
                      ? "समर्थित मिति: वि.सं. २०००–२०९० (ई.सं. १९४३–२०३३) — जन्म मिति रूपान्तरण समेत!"
                      : "Range supported: B.S. 2000–2090 (A.D. 1943–2033) — supports Dates of Birth!"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText("ad", bsToAdResult.numeric)}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-border bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-navy-tint hover:text-navy-text cursor-pointer"
                >
                  {copiedId === "ad" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-verified" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Offline Roman -> Nepali Scratchpad */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#0F172A]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <Languages className="h-4 w-4 text-navy-text" />
            <h2>
              {locale === "ne"
                ? "अफलाइन रोमन → नेपाली युनिकोड प्याड"
                : "Offline Roman → नेपाली Unicode Scratchpad"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-border bg-paper px-2.5 py-1.5 text-xs font-medium text-ink-muted">
              <input
                type="checkbox"
                checked={keepAcronyms}
                onChange={(e) => setKeepAcronyms(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-navy"
              />
              <span>Nepali + EN Acronyms</span>
            </label>
            <button
              type="button"
              onClick={() => copyText("roman", nepaliOutput)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-crimson-hover cursor-pointer"
            >
            {copiedId === "roman" ? (
              <>
                <Check className="h-3.5 w-3.5" />
                {locale === "ne" ? "कपी भयो!" : "Copied!"}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {locale === "ne" ? "नेपाली युनिकोड कपी" : "Copy Nepali Unicode"}
              </>
            )}
          </button>
          </div>
        </div>

        <p className="mt-2 text-[11px] text-ink-muted">
          Tip: Capital <code className="rounded bg-subtle px-1">T / D / N / Sh</code> for retroflex{" "}
          <span className="font-devanagari">ट / ड / ण / ष</span> ·{" "}
          <code className="rounded bg-subtle px-1">aa</code> ={" "}
          <span className="font-devanagari">आ</span> ·{" "}
          <code className="rounded bg-subtle px-1">ch / chh / x</code> ={" "}
          <span className="font-devanagari">च / छ</span> ·{" "}
          <code className="rounded bg-subtle px-1">^</code> ={" "}
          <span className="font-devanagari">ँ</span>
        </p>

        {activeCandidates.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-lg border border-navy/25 bg-navy-tint/60 px-3 py-2 text-xs">
            <span className="mr-1 text-[11px] font-semibold text-navy-text">
              Suggestions for &ldquo;{activeWord}&rdquo;:
            </span>
            {activeCandidates.map((cand, idx) => (
              <button
                key={cand}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  setRomanText(replaceTrailingWord(romanText, cand));
                }}
                className={`font-devanagari rounded-md px-2 py-0.5 text-xs font-medium transition-colors cursor-pointer ${
                  idx === 0
                    ? "bg-navy text-white"
                    : "border border-stone-border bg-surface text-ink hover:border-navy"
                }`}
              >
                <span className="mr-1 opacity-70">{idx + 1}.</span>
                {cand}
              </button>
            ))}
          </div>
        )}

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="roman-pad"
              className="mb-1.5 block text-xs font-semibold text-ink-muted"
            >
              {locale === "ne" ? "रोमन नेपाली लेख्नुहोस्" : "Type Romanized Nepali"}
            </label>
            <textarea
              id="roman-pad"
              rows={5}
              value={romanText}
              onChange={(e) => setRomanText(e.target.value)}
              className="w-full rounded-lg border border-stone-strong bg-paper p-3 text-sm leading-relaxed text-ink focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 block text-xs font-semibold text-ink-muted">
              {locale === "ne" ? "नेपाली युनिकोड नतिजा" : "Instant Nepali Unicode Output"}
            </div>
            <div
              lang="ne"
              className="font-devanagari min-h-[126px] rounded-lg border border-stone-border bg-subtle/70 p-3 text-base leading-relaxed text-ink"
            >
              {nepaliOutput}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
