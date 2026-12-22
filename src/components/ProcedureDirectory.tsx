"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  FilePenLine,
  FileSignature,
  Globe,
  GraduationCap,
  Landmark,
  MapPin,
  Receipt,
  Search,
  Shield,
  ShieldCheck,
  Wallet,
  WifiOff,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toNepaliDigits } from "@/lib/bs-date";
import {
  CATEGORY_LABELS,
  GITHUB_CONTRIBUTING_URL,
  UI_COPY,
  t,
} from "@/lib/i18n";
import type { Procedure, ProcedureCategory } from "@/lib/types";
import { GitHubIcon } from "./GitHubIcon";

interface ProcedureDirectoryProps {
  procedures: Procedure[];
}

const CATEGORIES: (ProcedureCategory | "all")[] = [
  "all",
  "ward",
  "land",
  "citizenship",
  "tax",
  "rent",
  "education",
  "employment",
];

const POPULAR_SLUGS = [
  "char-killa-pramanit",
  "personal-pan-registration",
  "lost-citizenship-copy",
  "school-leave-application",
];

const CATEGORY_BADGE_CLASS: Record<ProcedureCategory, string> = {
  ward: "bg-navy-tint text-navy-text",
  land: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  citizenship: "bg-crimson-tint text-crimson-text",
  tax: "bg-verified-tint text-verified",
  rent: "bg-subtle text-ink-muted",
  education: "bg-violet-500/15 text-violet-800 dark:text-violet-300",
  employment: "bg-orange-500/15 text-orange-800 dark:text-orange-300",
};

function CategoryIcon({
  category,
  className = "h-4 w-4",
}: {
  category: ProcedureCategory;
  className?: string;
}) {
  switch (category) {
    case "ward":
      return <Landmark className={className} />;
    case "land":
      return <MapPin className={className} />;
    case "citizenship":
      return <Shield className={className} />;
    case "tax":
      return <Receipt className={className} />;
    case "rent":
      return <FileSignature className={className} />;
    case "education":
      return <GraduationCap className={className} />;
    case "employment":
      return <Briefcase className={className} />;
  }
}

function HimalayanHairline() {
  return (
    <div className="my-10 flex items-center gap-3 text-stone-strong" aria-hidden="true">
      <div className="h-px flex-1 bg-stone-border" />
      <svg
        width="160"
        height="18"
        viewBox="0 0 160 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-75"
      >
        <path
          d="M0 16H34L48 6L58 13L72 2L86 12L96 7L112 16H160"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M67 5.5L72 2L77 5.5"
          stroke="#DC143C"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="h-px flex-1 bg-stone-border" />
    </div>
  );
}

function HeroNivedanPreview({ locale }: { locale: "en" | "ne" }) {
  return (
    <Link
      href="/procedure/char-killa-pramanit"
      className="group relative mx-auto block w-full max-w-[390px] lg:ml-auto lg:mr-0"
      aria-label="Open Four-Boundary Land Verification Nivedan builder"
    >
      {/* Back stacked paper sheet */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-[2deg] rounded-md border border-stone-strong/70 bg-subtle transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3 group-hover:rotate-[3deg]"
      />

      {/* Front authentic A4 Nepali Nivedan sheet */}
      <div
        lang="ne"
        className="hero-sheet-shadow font-devanagari relative rounded-2xl border border-slate-300 bg-white p-6 text-[#111827] transition-transform duration-300 group-hover:-translate-y-1 sm:p-7"
      >
        {/* Top Crimson & Blue official letterhead line */}
        <div className="mb-4 flex h-1 w-full overflow-hidden rounded-full">
          <span className="w-1/3 bg-[#C51D34]" />
          <span className="w-1/3 bg-[#003893]" />
          <span className="w-1/3 bg-[#003893]" />
        </div>

        <div className="flex items-start justify-between text-[11px]">
          <div className="space-y-0.5 leading-snug">
            <p className="font-bold text-[#0f172a]">श्रीमान् वडा अध्यक्षज्यू,</p>
            <p className="text-neutral-700">ललितपुर महानगरपालिका वडा नं. १०</p>
            <p className="text-neutral-600">ललितपुर ।</p>
          </div>
          <p className="shrink-0 font-semibold text-neutral-800">
            मिति: २०८३/०९/०७
          </p>
        </div>

        <div className="mt-4 text-center">
          <span className="inline-block border-b-[1.5px] border-neutral-900 pb-0.5 text-[12px] font-bold">
            विषय: चार किल्ला प्रमाणित गरी पाउँ ।
          </span>
        </div>

        <p className="mt-3 text-[11px] font-semibold">महोदय,</p>
        <p className="mt-1 indent-5 text-justify text-[10.5px] leading-[1.75] text-neutral-800">
          उपरोक्त सम्बन्धमा म निवेदकको नाममा दर्ता कायम रहेको तपसिल बमोजिमको
          जग्गाको बैंक कर्जा प्रयोजनका लागि चार किल्ला प्रमाणित सिफारिस आवश्यक
          परेको हुनाले आवश्यक कागजातहरू संलग्न राखी सादर अनुरोध गर्दछु ।
        </p>

        {/* Mini Tapasil Table */}
        <div className="mt-3 overflow-hidden rounded-[2px] border border-neutral-400 text-[10px]">
          <div className="grid grid-cols-3 border-b border-neutral-300 bg-neutral-50 px-2 py-1 font-semibold">
            <span>पूर्व किल्ला</span>
            <span className="col-span-2 font-normal text-neutral-700">
              २० फिटे पक्की बाटो
            </span>
          </div>
          <div className="grid grid-cols-3 px-2 py-1 font-semibold">
            <span>पश्चिम किल्ला</span>
            <span className="col-span-2 font-normal text-neutral-700">
              सँधियारको जग्गा
            </span>
          </div>
        </div>

        {/* Bottom signature + subtle Simrik Crimson geometric stamp */}
        <div className="mt-4 flex items-end justify-between">
          <div className="inline-flex h-12 w-12 -rotate-6 flex-col items-center justify-center rounded-full border-[1.5px] border-[#DC143C]/70 text-center text-[7px] font-bold uppercase tracking-wider text-[#DC143C]">
            <span>A4</span>
            <span>Ready</span>
          </div>
          <div className="text-right text-[10.5px] leading-snug">
            <p className="font-bold">भवदीय,</p>
            <div className="mt-4 border-t border-dotted border-neutral-500 pt-0.5 text-neutral-700">
              निवेदक (हस्ताक्षर)
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-2.5 text-[11px] font-semibold text-[#003893] group-hover:text-[#DC143C] transition-colors">
          <span>
            {locale === "ne"
              ? "यो निवेदन तयार पार्नुहोस्"
              : "Try this live A4 builder"}
          </span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export function ProcedureDirectory({ procedures }: ProcedureDirectoryProps) {
  const { locale } = useLanguage();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    ProcedureCategory | "all"
  >("all");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Press "/" anywhere to jump into search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: procedures.length };
    for (const cat of CATEGORIES) {
      if (cat !== "all") {
        map[cat] = procedures.filter((p) => p.category === cat).length;
      }
    }
    return map;
  }, [procedures]);

  const popularProcedures = useMemo(
    () =>
      POPULAR_SLUGS.map((slug) =>
        procedures.find((p) => p.slug === slug)
      ).filter((p): p is Procedure => Boolean(p)),
    [procedures]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return procedures.filter((proc) => {
      if (activeCategory !== "all" && proc.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        proc.slug,
        proc.category,
        proc.title.en,
        proc.title.ne,
        proc.summary.en,
        proc.summary.ne,
        proc.office.en,
        proc.office.ne,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [procedures, query, activeCategory]);

  const fmtNum = (n: number) =>
    locale === "ne" ? toNepaliDigits(n) : String(n);

  const showPopular = !query.trim() && activeCategory === "all";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
      {/* Split Civic Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#003893]/20 bg-[#003893]/5 px-3 py-1 text-xs font-bold text-[#003893] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C51D34] dark:bg-[#FF4D6D]" />
            <span>
              {locale === "ne"
                ? "निःशुल्क · अफलाइन · गोपनीय नागरिक सेवा"
                : "Free · Offline-Ready · Browser-Private"}
            </span>
          </div>

          <h1
            className={`${
              locale === "ne" ? "font-devanagari" : "font-sans"
            } text-3xl font-black leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] text-balance`}
          >
            {t(UI_COPY.heroTitle, locale)}
          </h1>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-[17px]">
            {t(UI_COPY.heroSubtitle, locale)}
          </p>

          {/* Elevated Search Bar */}
          <div className="relative mt-7 max-w-xl">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(UI_COPY.searchPlaceholder, locale)}
              aria-label={t(UI_COPY.searchPlaceholder, locale)}
              className="h-13 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-12 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition-all focus:border-[#C51D34] focus:ring-2 focus:ring-[#C51D34]/15 focus:outline-none dark:border-slate-800 dark:bg-[#0F172A] dark:text-white dark:placeholder:text-slate-500"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none hidden sm:inline-flex absolute right-3.5 top-1/2 -translate-y-1/2 items-center rounded border border-stone-border bg-subtle px-1.5 py-0.5 text-[11px] font-medium text-ink-muted"
              >
                /
              </kbd>
            )}
          </div>

          {/* Grounded Civic Trust Row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-verified" />
              {fmtNum(procedures.length)}{" "}
              {locale === "ne" ? "प्रक्रियाहरू" : "procedures"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <WifiOff className="h-3.5 w-3.5 text-navy-text" />
              {locale === "ne" ? "अफलाइन PWA" : "Offline-ready PWA"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-crimson-text" />
              {locale === "ne"
                ? "कुनै सर्भर वा ट्र्याकिङ छैन"
                : "Zero backend & private"}
            </span>
          </div>
        </div>

        {/* Right Hero Tactile Mini Nivedan Preview */}
        <div className="lg:col-span-5">
          <HeroNivedanPreview locale={locale} />
        </div>
      </section>

      <HimalayanHairline />

      {/* Popular Quick-Start Row */}
      {showPopular && popularProcedures.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-muted">
            {locale === "ne" ? "सबैभन्दा बढी खोजिने सेवाहरू" : "Popular Right Now"}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {popularProcedures.map((proc) => (
              <Link
                key={proc.slug}
                href={`/procedure/${proc.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition-all hover:border-[#C51D34] active:scale-[0.98] dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-[#C51D34]"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    CATEGORY_BADGE_CLASS[proc.category]
                  }`}
                >
                  <CategoryIcon category={proc.category} className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-devanagari truncate text-sm font-semibold text-ink group-hover:text-navy-text transition-colors">
                    {locale === "ne" ? proc.title.ne : proc.title.en}
                  </div>
                  <div className="font-devanagari truncate text-[11px] text-ink-muted">
                    {locale === "ne" ? proc.title.en : proc.title.ne}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Category Filter Bar */}
      <section className="flex flex-wrap items-center gap-2 border-b border-stone-border pb-5">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          const label = t(CATEGORY_LABELS[cat], locale);
          const count = counts[cat] ?? 0;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all active:scale-95 cursor-pointer sm:text-sm ${
                isActive
                  ? "bg-[#003893] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-[#003893] hover:text-[#003893] dark:border-slate-800 dark:bg-[#0F172A] dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              }`}
            >
              {cat !== "all" && (
                <CategoryIcon category={cat} className="h-3.5 w-3.5 opacity-85" />
              )}
              <span>{label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-subtle text-ink-muted"
                }`}
              >
                {fmtNum(count)}
              </span>
            </button>
          );
        })}
      </section>

      {/* Directory Grid */}
      {filtered.length > 0 ? (
        <section className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((proc) => (
            <Link
              key={proc.slug}
              href={`/procedure/${proc.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-150 hover:border-[#C51D34] hover:shadow-md active:scale-[0.98] dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-[#C51D34]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-0.5 text-xs font-bold ${
                      CATEGORY_BADGE_CLASS[proc.category]
                    }`}
                  >
                    <CategoryIcon category={proc.category} className="h-3 w-3" />
                    {t(CATEGORY_LABELS[proc.category], locale)}
                  </span>
                  {proc.serviceMode === "online_portal" && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#003893]/10 px-2 py-0.5 text-[11px] font-bold text-[#003893] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                      <Globe className="h-3 w-3" />
                      {locale === "ne" ? "अनलाइन पोर्टल" : "Online Portal"}
                    </span>
                  )}
                  {!proc.lastVerified && (
                    <span className="inline-flex items-center rounded-lg bg-amber-500/10 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                      {t(UI_COPY.unverified, locale)}
                    </span>
                  )}
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                  {fmtNum(proc.documents.length)} {t(UI_COPY.docsCount, locale)}
                </span>
              </div>

              <div className="mt-4">
                <h2
                  className={`${
                    locale === "ne" ? "font-devanagari" : "font-sans"
                  } text-[1.15rem] font-extrabold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-[#C51D34] dark:text-white dark:group-hover:text-[#FF4D6D]`}
                >
                  {locale === "ne" ? proc.title.ne : proc.title.en}
                </h2>
                <p className="font-devanagari mt-0.5 text-xs font-semibold text-[#003893] dark:text-[#38BDF8]">
                  {locale === "ne" ? proc.title.en : proc.title.ne}
                </p>
              </div>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">
                {t(proc.summary, locale)}
              </p>

              <dl className="mt-4 space-y-1.5 border-t border-stone-border/80 pt-3.5 text-xs text-ink-muted">
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-ink-muted/75" />
                  <dd className="line-clamp-1 text-ink">
                    {t(proc.office, locale)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5 shrink-0 text-verified" />
                    <dd className="truncate">{t(proc.officialFee, locale)}</dd>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1">
                    <Clock className="h-3 w-3 text-ink-muted/70" />
                    <dd className="truncate max-w-[110px]">
                      {t(proc.estimatedTime, locale)}
                    </dd>
                  </span>
                </div>
              </dl>

              <div className="mt-4 flex items-center justify-between pt-0.5 text-xs font-semibold text-crimson-text">
                <span>{t(UI_COPY.openProcedure, locale)}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <section className="mt-10 rounded-xl border border-dashed border-stone-strong bg-surface px-6 py-14 text-center">
          <Search className="mx-auto h-7 w-7 text-ink-muted/70" />
          <h2 className="mt-3 text-lg font-semibold text-ink">
            {t(UI_COPY.noResultsTitle, locale)}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            {t(UI_COPY.noResultsDesc, locale)}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/custom"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-hover"
            >
              <FilePenLine className="h-4 w-4" />
              {locale === "ne" ? "खुला निवेदन लेख्नुहोस्" : "Write a Custom Letter"}
            </Link>
            <a
              href={GITHUB_CONTRIBUTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
            >
              <GitHubIcon className="h-4 w-4" />
              {t(UI_COPY.contributeCta, locale)}
            </a>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="rounded-lg border border-stone-border bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle cursor-pointer"
            >
              {t(UI_COPY.resetFilters, locale)}
            </button>
          </div>
        </section>
      )}

      {/* Universal Custom Nivedan Callout */}
      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7 dark:border-slate-800 dark:bg-[#0F172A]">
        <div className="max-w-2xl">
          <h2
            className={`${
              locale === "ne" ? "font-devanagari" : "font-sans"
            } text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl`}
          >
            {locale === "ne"
              ? "तपाईंलाई चाहिएको निवेदन सूचीमा छैन?"
              : "Need a different letter or form?"}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {locale === "ne"
              ? "बिजुली मिटर, खानेपानी, विद्यालय, उजुरी वा अन्य जुनसुकै आधिकारिक नेपाली निवेदन खुला निवेदन जेनेरेटरबाट तुरुन्त तयार पार्नुहोस्।"
              : "Draft any Nepali official letter (electricity meter, water supply, complaint, school, bank, or committee) with A4 print formatting, WhatsApp share, and .docx export."}
          </p>
        </div>
        <Link
          href="/custom"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-crimson px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-crimson-hover"
        >
          <FilePenLine className="h-4 w-4" />
          {locale === "ne" ? "खुला निवेदन खोल्नुहोस्" : "Open Custom Builder"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
