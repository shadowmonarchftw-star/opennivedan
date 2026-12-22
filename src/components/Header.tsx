"use client";

import Link from "next/link";
import { FilePenLine, Moon, Sun, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { GITHUB_REPO_URL, UI_COPY, t } from "@/lib/i18n";
import { GitHubIcon } from "./GitHubIcon";

function OpenNivedanMark() {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#003893] bg-[#C51D34] text-white shadow-sm">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 3.5H14.5L18.5 7.5V20.5H6V3.5Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M14 3.5V8H18.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12H15M9.5 15.75H13.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function Header() {
  const { locale, setLocale } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#0A0F1A]/95">
      {/* Signature 3-segment Nepal flag stripe */}
      <div className="flex h-1.5 w-full" aria-hidden="true">
        <div className="w-1/3 bg-[#C51D34]" />
        <div className="w-1/3 bg-[#003893] dark:bg-white" />
        <div className="w-1/3 bg-[#003893]" />
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90"
        >
          <OpenNivedanMark />
          <div className="min-w-0 flex flex-col leading-tight">
            <div className="flex items-center gap-2">
              <span
                className={`truncate text-base font-black tracking-tight text-slate-900 dark:text-white sm:text-lg ${
                  locale === "ne" ? "font-devanagari" : "uppercase"
                }`}
              >
                {t(UI_COPY.brandName, locale)}
              </span>
              <span className="hidden rounded bg-[#003893] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white sm:inline-block">
                {locale === "ne" ? "नेपाल नागरिक सेवा" : "OPEN CIVIC TOOL"}
              </span>
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="truncate">
                {locale === "ne"
                  ? "अफलाइन रेडी · OpenNivedan"
                  : "Offline Ready · ओपन निवेदन"}
              </span>
            </div>
          </div>
        </Link>

        <nav className="flex shrink-0 items-center gap-2">
          <Link
            href="/tools"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-2.5 text-xs font-semibold text-slate-700 transition-all hover:border-[#003893] hover:text-[#003893] active:scale-95 dark:border-slate-800 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8] sm:px-3"
          >
            <Wrench className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t(UI_COPY.navTools, locale)}</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? t(UI_COPY.switchToLight, locale)
                : t(UI_COPY.switchToDark, locale)
            }
            title={
              theme === "dark"
                ? t(UI_COPY.switchToLight, locale)
                : t(UI_COPY.switchToDark, locale)
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-all hover:border-[#003893] hover:text-[#003893] active:scale-95 dark:border-slate-800 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8] cursor-pointer"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-[#0F172A]"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`h-full rounded-md px-2.5 text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                locale === "en"
                  ? "bg-[#C51D34] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("ne")}
              aria-pressed={locale === "ne"}
              className={`font-devanagari h-full rounded-md px-2.5 text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                locale === "ne"
                  ? "bg-[#C51D34] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              नेपाली
            </button>
          </div>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-slate-700 transition-all hover:border-[#C51D34] hover:text-[#C51D34] active:scale-95 dark:border-slate-800 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:border-[#FF4D6D] dark:hover:text-[#FF4D6D] md:inline-flex"
            aria-label="OpenNivedan on GitHub"
            title="OpenNivedan on GitHub"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <Link
            href="/custom"
            className="hidden h-9 items-center gap-1.5 rounded-lg bg-[#C51D34] px-3.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#A8152A] active:scale-95 sm:inline-flex"
          >
            <FilePenLine className="h-3.5 w-3.5" />
            <span>{t(UI_COPY.navCustom, locale)}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
