"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  TriangleAlert,
  Clock,
  ExternalLink,
  FilePenLine,
  FileText,
  Globe,
  ListChecks,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { toNepaliDigits } from "@/lib/bs-date";
import {
  CATEGORY_LABELS,
  GITHUB_EDIT_BASE,
  UI_COPY,
  t,
} from "@/lib/i18n";
import type { Procedure } from "@/lib/types";
import { DocumentChecklist } from "./DocumentChecklist";
import { NivedanBuilder } from "./NivedanBuilder";

interface ProcedureWorkspaceProps {
  procedure: Procedure;
}

export function ProcedureWorkspace({ procedure }: ProcedureWorkspaceProps) {
  const { locale } = useLanguage();
  const [activeTab, setActiveTab] = useState<"checklist" | "builder">(
    "checklist"
  );
  const checklistStorageKey = `opennivedan:checklist:${procedure.slug}`;
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      if (window.location.hash.startsWith("#draft=")) {
        setActiveTab("builder");
      }
      try {
        const raw = window.localStorage.getItem(checklistStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw) as Record<string, boolean>;
          if (parsed && typeof parsed === "object") {
            setCheckedIds(parsed);
          }
        }
      } catch {
        // Ignore storage access errors
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [checklistStorageKey]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        checklistStorageKey,
        JSON.stringify(checkedIds)
      );
    } catch {
      // Ignore
    }
  }, [checkedIds, hydrated, checklistStorageKey]);

  const handleToggleDoc = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleResetChecklist = () => {
    setCheckedIds({});
  };

  const totalDocs = procedure.documents.length;
  const doneDocs = procedure.documents.filter((d) => checkedIds[d.id]).length;
  const fmt = (n: number) => (locale === "ne" ? toNepaliDigits(n) : String(n));

  const editUrl = `${GITHUB_EDIT_BASE}/${procedure.githubEditPath}`;

  return (
    <div className="print-reset-layout mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      {/* Top Breadcrumb & Contribution Links */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-crimson"
        >
          <ArrowLeft className="h-4 w-4" />
          {t(UI_COPY.backToDirectory, locale)}
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          {procedure.lastVerified ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-verified-tint px-2.5 py-1 font-medium text-verified">
              <CalendarCheck className="h-3.5 w-3.5" />
              {t(UI_COPY.lastVerified, locale)}: {procedure.lastVerified}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-800 dark:text-amber-300">
              <TriangleAlert className="h-3.5 w-3.5" />
              {t(UI_COPY.unverified, locale)}
            </span>
          )}
          <a
            href={editUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-stone-border bg-surface px-2.5 py-1 font-medium text-ink-muted transition-colors hover:border-crimson/40 hover:text-crimson"
          >
            <ExternalLink className="h-3 w-3" />
            {t(UI_COPY.editOnGitHub, locale)}
          </a>
        </div>
      </div>

      {/* Procedure Heading */}
      <header className="no-print mt-5">
        <span className="inline-flex items-center rounded-lg bg-[#003893]/10 px-2.5 py-0.5 text-xs font-bold text-[#003893] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
          {t(CATEGORY_LABELS[procedure.category], locale)}
        </span>
        {procedure.serviceMode === "online_portal" && (
          <span className="ml-2 inline-flex items-center gap-1 rounded-lg bg-[#003893] px-2.5 py-0.5 text-xs font-bold text-white">
            <Globe className="h-3 w-3" />
            {locale === "ne" ? "अनलाइन पोर्टल सेवा" : "Online Portal Service"}
          </span>
        )}
        {procedure.serviceMode === "anusuchi" && (
          <span className="ml-2 inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:text-amber-300">
            <FileText className="h-3 w-3" />
            {locale === "ne" ? "अनुसूची फारम" : "Official Schedule Form"}
          </span>
        )}
        <h1
          className={`${
            locale === "ne" ? "font-devanagari" : "font-sans"
          } mt-2.5 text-2xl font-black leading-snug tracking-tight text-slate-900 dark:text-white sm:text-4xl`}
        >
          {locale === "ne" ? procedure.title.ne : procedure.title.en}
        </h1>
        <p className="font-devanagari mt-1 text-base font-bold text-[#003893] dark:text-[#38BDF8]">
          {locale === "ne" ? procedure.title.en : procedure.title.ne}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
          {t(procedure.summary, locale)}
        </p>

        {!procedure.lastVerified && (
          <p className="mt-4 flex max-w-3xl items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs font-medium leading-relaxed text-amber-950 dark:text-amber-100">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            {t(UI_COPY.unverifiedNotice, locale)}
          </p>
        )}

        {procedure.serviceMode === "online_portal" && (
          <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-[#003893]/30 bg-[#003893] p-5 text-white shadow-sm sm:flex-row sm:items-center">
            <div className="max-w-2xl space-y-1">
              <div className="flex items-center gap-2 text-sm font-extrabold">
                <Globe className="h-4 w-4 shrink-0" />
                <span>
                  {locale === "ne"
                    ? "यो सेवा आधिकारिक अनलाइन पोर्टलबाट हुन्छ"
                    : "Primary Process: Official Online Portal"}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-blue-100">
                {locale === "ne"
                  ? "यस सेवाका लागि सामान्यतया कागजी निवेदन आवश्यक पर्दैन। तलको कागजात सूची तयार गरी सीधै सरकारी अनलाइन पोर्टलबाट आवेदन दिनुहोस्। आवश्यक परेमा मात्र ऐच्छिक फलो-अप निवेदन प्रयोग गर्नुहोस्।"
                  : "A paper Nivedan is usually not required here. Gather the checklist documents and apply directly on the official government portal. Use the optional follow-up letter only for in-person escalation or corrections."}
              </p>
            </div>
            {procedure.officialPortal && (
              <a
                href={procedure.officialPortal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#003893] shadow-sm transition-all hover:bg-slate-100 active:scale-95"
              >
                <span>{t(procedure.officialPortal.label, locale)}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            )}
          </div>
        )}

        {procedure.serviceMode === "anusuchi" && (
          <div className="mt-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
            <div className="flex items-center gap-2 font-extrabold text-amber-900 dark:text-amber-300">
              <FileText className="h-4 w-4 shrink-0" />
              <span>
                {locale === "ne"
                  ? "महत्वपूर्ण: आधिकारिक अनुसूची (Schedule) फारम आवश्यक पर्न सक्छ"
                  : "Note: Official Schedule (अनुसूची) Form Required"}
              </span>
            </div>
            <p className="mt-1">
              {locale === "ne"
                ? "वडा वा प्रशासन कार्यालयमा निर्धारित छपाइ अनुसूची फारम भर्नुपर्छ। यहाँको निवेदन ढाँचा ढिलो दर्ता, हराएको विवरण वा सहायक कभर लेटर (Supporting Letter) का लागि तयार पारिएको हो।"
                : "Offices typically require their official printed Schedule (अनुसूची) form for final registration. Use the letter template here as a supporting cover letter, late-registration explanation, or office request."}
            </p>
          </div>
        )}

        {procedure.officialPortal && procedure.serviceMode !== "online_portal" && (
          <div className="mt-4 inline-flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#003893] dark:text-[#38BDF8]">
              <Globe className="h-3.5 w-3.5" />
              {locale === "ne"
                ? "आधिकारिक सरकारी पोर्टल:"
                : "Official Portal:"}
            </span>
            <a
              href={procedure.officialPortal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-slate-900 underline decoration-[#003893]/40 underline-offset-2 transition-colors hover:text-[#C51D34] dark:text-white dark:hover:text-[#FF4D6D]"
            >
              <span>{t(procedure.officialPortal.label, locale)}</span>
              <span className="font-normal text-slate-500 dark:text-slate-400">
                ({procedure.officialPortal.url.replace(/^https?:\/\/|\/$/g, "")})
              </span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          </div>
        )}
      </header>

      {/* Metadata Summary Strip */}
      <dl className="no-print mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <Building2 className="h-3.5 w-3.5 text-crimson-text" />
            {t(UI_COPY.metaOffice, locale)}
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-snug text-ink">
            {t(procedure.office, locale)}
          </dd>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <Clock className="h-3.5 w-3.5 text-navy-text" />
            {t(UI_COPY.metaTime, locale)}
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-snug text-ink">
            {t(procedure.estimatedTime, locale)}
          </dd>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <Wallet className="h-3.5 w-3.5 text-verified" />
            {t(UI_COPY.metaFee, locale)}
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-snug text-ink">
            {t(procedure.officialFee, locale)}
          </dd>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
          <dt className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <ListChecks className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            {t(UI_COPY.metaDocs, locale)}
          </dt>
          <dd className="mt-1.5 text-sm font-semibold leading-snug text-ink tabular-nums">
            {fmt(doneDocs)} / {fmt(totalDocs)}{" "}
            <span className="font-normal text-ink-muted">
              {t(UI_COPY.checklistProgress, locale)}
            </span>
          </dd>
        </div>
      </dl>

      {/* Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Procedure workspace views"
        className="no-print mt-7 inline-flex w-full flex-wrap gap-1 rounded-xl border border-stone-border bg-subtle/70 p-1 sm:w-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "checklist"}
          onClick={() => setActiveTab("checklist")}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer sm:flex-none ${
            activeTab === "checklist"
              ? "bg-surface text-ink shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <ListChecks className="h-4 w-4" />
          <span>{t(UI_COPY.tabChecklist, locale)}</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
              doneDocs === totalDocs && totalDocs > 0
                ? "bg-verified-tint text-verified"
                : "bg-subtle text-ink-muted"
            }`}
          >
            {fmt(doneDocs)}/{fmt(totalDocs)}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "builder"}
          onClick={() => setActiveTab("builder")}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer sm:flex-none ${
            activeTab === "builder"
              ? "bg-surface text-crimson-text shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <FilePenLine className="h-4 w-4" />
          <span>
            {procedure.serviceMode === "online_portal"
              ? locale === "ne"
                ? "ऐच्छिक फलो-अप निवेदन"
                : "Optional Follow-up Letter"
              : t(UI_COPY.tabBuilder, locale)}
          </span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="print-reset-layout mt-6">
        {activeTab === "checklist" ? (
          <DocumentChecklist
            procedure={procedure}
            checkedIds={checkedIds}
            onToggle={handleToggleDoc}
            onReset={handleResetChecklist}
            onProceedToBuilder={() => {
              setActiveTab("builder");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        ) : (
          <NivedanBuilder procedure={procedure} />
        )}
      </div>
    </div>
  );
}
