"use client";

import { ShieldCheck } from "lucide-react";
import { GitHubIcon } from "./GitHubIcon";
import { useLanguage } from "@/context/LanguageContext";
import {
  GITHUB_CONTRIBUTING_URL,
  GITHUB_REPO_URL,
  UI_COPY,
  t,
} from "@/lib/i18n";

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="no-print border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-xl space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <ShieldCheck className="h-4 w-4 text-verified" />
              <span>
                {locale === "en"
                  ? "100% Static & Browser-Private — Zero Tracking, Zero Backend"
                  : "१००% स्ट्याटिक र ब्राउजरमा सुरक्षित — कुनै ट्र्याकिङ छैन"}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              {t(UI_COPY.footerMission, locale)}
            </p>
            <p className="text-xs leading-relaxed text-ink-muted/85">
              {t(UI_COPY.footerDisclaimer, locale)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-ink-muted">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-crimson-text"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={GITHUB_CONTRIBUTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-crimson-text"
            >
              CONTRIBUTING.md
            </a>
            <span className="text-xs text-ink-muted/70">MIT License</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
