"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookmarkCheck,
  Calendar,
  Check,
  Copy,
  Download,
  Eraser,
  FileMinus,
  FileText,
  Fingerprint,
  Image as ImageIcon,
  Languages,
  MessageCircle,
  Plus,
  Printer,
  QrCode,
  Share2,
  Sparkles,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import QRCode from "qrcode";
import { useLanguage } from "@/context/LanguageContext";
import { getTodayBS, toNepaliDigits } from "@/lib/bs-date";
import { downloadNivedanDocx, downloadNivedanTxt } from "@/lib/export-docx";
import { UI_COPY, t } from "@/lib/i18n";
import {
  extractTrailingRomanWord,
  getNepaliCandidates,
  replaceTrailingWord,
  romanToNepali,
  transliterateOnSpace,
} from "@/lib/roman-nepali";
import {
  hasUserContent,
  readBackups,
  readDraft,
  writeBackups,
  writeDraft,
} from "@/lib/draft-store";
import { decodeDraftHash, encodeDraftHash } from "@/lib/share-draft";
import {
  buildInitialValues,
  getRepeaterValue,
  isExampleValue,
  renderPlainTextDocument,
} from "@/lib/template-engine";
import type { FormField, FormValues, Procedure } from "@/lib/types";
import { BsDatePicker } from "./BsDatePicker";
import { GeminiCopilotBox } from "./GeminiCopilotBox";
import { NivedanA4Preview } from "./NivedanA4Preview";

interface NivedanBuilderProps {
  procedure: Procedure;
}

const PROFILE_STORAGE_KEY = "opennivedan:profile";
const PROFILE_FIELD_KEYS = [
  "applicant_name",
  "father_name",
  "mother_name",
  "grandfather_name",
  "citizenship_no",
  "applicant_address",
  "permanent_address",
  "phone",
  "municipality",
  "ward_no",
  "district",
  "dob_bs",
];

const SECTION_ORDER: FormField["section"][] = [
  "office",
  "parties",
  "applicant",
  "details",
  "terms",
];

const cellKey = (field: string, row: number, col: string) =>
  `${field}.${row}.${col}`;

export function NivedanBuilder({ procedure }: NivedanBuilderProps) {
  const { locale } = useLanguage();
  const storageKey = `opennivedan:draft:${procedure.slug}`;

  const [values, setValues] = useState<FormValues>(() =>
    buildInitialValues(procedure, "default")
  );
  const [hydrated, setHydrated] = useState(false);
  const [convertDigits, setConvertDigits] = useState(true);
  const [romanMode, setRomanMode] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showPhotoBox, setShowPhotoBox] = useState(false);
  const [showThumbprints, setShowThumbprints] = useState(false);
  const [previewZoom, setPreviewZoom] = useState<85 | 100>(100);
  const [hasSavedProfile, setHasSavedProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);
  const [customBody, setCustomBody] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [loadedFromShare, setLoadedFromShare] = useState(false);
  const [backupCount, setBackupCount] = useState(0);
  // Inputs still holding text from "Preview Example"; only these clear on focus.
  const [sampleKeys, setSampleKeys] = useState<ReadonlySet<string>>(new Set());
  const [blankPrintMode, setBlankPrintMode] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [exportingDocx, setExportingDocx] = useState(false);

  // Hydrate from URL #draft= link first, otherwise localStorage draft
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const profileRaw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
        if (profileRaw) {
          setHasSavedProfile(true);
        }

        const shared = decodeDraftHash(window.location.hash);
        if (shared) {
          const incoming = {
            values: {
              ...buildInitialValues(procedure, "default"),
              ...shared.values,
            },
            customBody: shared.customBody ?? null,
          };
          setValues(incoming.values);
          setCustomBody(incoming.customBody);
          if (shared.showPhotoBox) setShowPhotoBox(true);
          if (shared.showThumbprints) setShowThumbprints(true);
          setLoadedFromShare(true);

          // Set the user's own draft aside before autosave replaces it
          const own = readDraft(storageKey);
          const backups = readBackups(storageKey);
          if (own && hasUserContent(procedure, own)) {
            backups.push(own);
            writeBackups(storageKey, backups);
          }
          setBackupCount(backups.length);
          writeDraft(storageKey, incoming);
          // Now stored locally: drop the hash so a reload keeps later edits
          window.history.replaceState(
            window.history.state,
            "",
            window.location.pathname + window.location.search
          );
          return;
        }

        setBackupCount(readBackups(storageKey).length);
        const saved = readDraft(storageKey);
        if (saved) {
          setValues((prev) => ({ ...prev, ...saved.values }));
          setCustomBody(saved.customBody);
        } else {
          const today = getTodayBS(true);
          const dateField = procedure.fields.find((f) => f.type === "date_bs");
          if (dateField) {
            setValues((prev) =>
              prev[dateField.name] ? prev : { ...prev, [dateField.name]: today }
            );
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
  }, [procedure, storageKey]);

  // Auto-save draft when values change after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      writeDraft(storageKey, { values, customBody });
    } catch {
      // Ignore storage quota errors
    }
  }, [values, customBody, hydrated, storageKey]);

  const groupedSections = useMemo(() => {
    const groups: { key: FormField["section"]; fields: FormField[] }[] = [];
    for (const sec of SECTION_ORDER) {
      const secFields = procedure.fields.filter((f) => f.section === sec);
      if (secFields.length > 0) {
        groups.push({ key: sec, fields: secFields });
      }
    }
    return groups;
  }, [procedure.fields]);

  const requiredStats = useMemo(() => {
    const req = procedure.fields.filter(
      (f) => f.required && f.type !== "repeater"
    );
    const filled = req.filter((f) => {
      const v = values[f.name];
      return typeof v === "string" && v.trim().length > 0;
    }).length;
    const pct = req.length > 0 ? Math.round((filled / req.length) * 100) : 100;
    return { total: req.length, filled, pct };
  }, [procedure.fields, values]);

  const fmt = (n: number) => (locale === "ne" ? toNepaliDigits(n) : String(n));

  const forgetSampleKeys = (matches: (key: string) => boolean) => {
    setSampleKeys((prev) => new Set([...prev].filter((key) => !matches(key))));
  };

  const applyFields = (patch: Record<string, string>) => {
    setValues((prev) => ({ ...prev, ...patch }));
    forgetSampleKeys((key) => key in patch);
  };

  const isUntouchedExample = (key: string, value: string) =>
    sampleKeys.has(key) || isExampleValue(value);

  const updateField = (name: string, nextValue: string, allowRoman = false) => {
    const processed =
      romanMode && allowRoman ? transliterateOnSpace(nextValue) : nextValue;
    applyFields({ [name]: processed });
  };

  const handleConvertFieldNow = (name: string) => {
    const current = values[name];
    if (typeof current !== "string" || !current.trim()) return;
    applyFields({ [name]: romanToNepali(current) });
  };

  const handleFocusField = (fieldName: string) => {
    const el = document.getElementById(`field-${fieldName}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      if (el instanceof HTMLElement) {
        window.setTimeout(() => el.focus(), 180);
      }
    }
  };

  const handleSaveProfile = () => {
    const profile: Record<string, string> = {};
    for (const key of PROFILE_FIELD_KEYS) {
      const val = values[key];
      if (typeof val === "string" && val.trim()) {
        if (!isUntouchedExample(key, val)) {
          profile[key] = val.trim();
        }
      }
    }
    // Cross-map address aliases cleanly
    if (profile.applicant_address && !profile.permanent_address) {
      profile.permanent_address = profile.applicant_address;
    } else if (profile.permanent_address && !profile.applicant_address) {
      profile.applicant_address = profile.permanent_address;
    }
    if (Object.keys(profile).length === 0) return;

    try {
      const prev = JSON.parse(
        window.localStorage.getItem(PROFILE_STORAGE_KEY) || "{}"
      ) as Record<string, string>;
      window.localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({ ...prev, ...profile })
      );
      setHasSavedProfile(true);
      setProfileNotice(t(UI_COPY.profileSaved, locale));
      window.setTimeout(() => setProfileNotice(null), 2600);
    } catch {
      // Ignore
    }
  };

  const handleAutofillProfile = () => {
    try {
      const saved = JSON.parse(
        window.localStorage.getItem(PROFILE_STORAGE_KEY) || "{}"
      ) as Record<string, string>;
      const patch: Record<string, string> = {};
      for (const field of procedure.fields) {
        if (field.type !== "repeater" && saved[field.name]) {
          patch[field.name] = saved[field.name];
        }
      }
      if (Object.keys(patch).length > 0) {
        applyFields(patch);
      }
    } catch {
      // Ignore
    }
  };

  const handleFillSample = () => {
    setValues(buildInitialValues(procedure, "sample"));
    setCustomBody(null);
    const keys = new Set<string>();
    for (const field of procedure.fields) {
      if (Array.isArray(field.sampleValue)) {
        field.sampleValue.forEach((row, rowIndex) => {
          for (const col of Object.keys(row)) {
            keys.add(cellKey(field.name, rowIndex, col));
          }
        });
      } else if (field.sampleValue !== field.defaultValue) {
        keys.add(field.name);
      }
    }
    setSampleKeys(keys);
  };

  const handleClearForm = () => {
    setValues(buildInitialValues(procedure, "default"));
    setCustomBody(null);
    setSampleKeys(new Set());
  };

  const handleRestoreBackup = () => {
    const backups = readBackups(storageKey);
    const own = backups.pop();
    if (!own) return;
    setValues({ ...buildInitialValues(procedure, "default"), ...own.values });
    setCustomBody(own.customBody);
    setSampleKeys(new Set());
    setLoadedFromShare(false);
    try {
      writeDraft(storageKey, own);
      writeBackups(storageKey, backups);
    } catch {
      // Ignore storage quota errors
    }
    setBackupCount(backups.length);
  };

  const handleDeleteBackups = () => {
    writeBackups(storageKey, []);
    setBackupCount(0);
  };

  const handleCopyUnicode = async () => {
    const text = renderPlainTextDocument(procedure, values, {
      convertDigits,
      customBody: customBody ?? undefined,
    });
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
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadDocx = async () => {
    setExportingDocx(true);
    try {
      await downloadNivedanDocx(procedure, values, {
        convertDigits,
        customBody: customBody ?? undefined,
        showPhotoBox,
        showThumbprints,
      });
    } finally {
      setExportingDocx(false);
    }
  };

  const handleDownloadTxt = () => {
    downloadNivedanTxt(procedure, values, {
      convertDigits,
      customBody: customBody ?? undefined,
    });
  };

  const handlePrint = () => {
    setBlankPrintMode(false);
    window.print();
  };

  const handlePrintBlank = () => {
    setBlankPrintMode(true);
    const restore = () => {
      setBlankPrintMode(false);
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.print();
        // Safety fallback in case afterprint doesn't fire in some browsers
        window.setTimeout(restore, 1500);
      });
    });
  };

  const handleToggleQr = async () => {
    if (qrOpen) {
      setQrOpen(false);
      return;
    }
    setQrOpen(true);
    setQrError(null);
    setQrDataUrl(null);
    const hash = encodeDraftHash(values, {
      showPhotoBox,
      showThumbprints,
      customBody,
    });
    const shareUrl = `${window.location.origin}${window.location.pathname}${hash}`;
    if (shareUrl.length > 2200) {
      setQrError(
        locale === "ne"
          ? "यो निवेदनमा धेरै विवरण भएकाले QR कोडमा अटाएन। कृपया Share Link प्रयोग गर्नुहोस्।"
          : "This draft is too long for a single QR code. Use Share Link instead."
      );
      return;
    }
    try {
      const dataUrl = await QRCode.toDataURL(shareUrl, {
        width: 220,
        margin: 2,
        errorCorrectionLevel: "M",
        color: { dark: "#003893", light: "#FFFFFF" },
      });
      setQrDataUrl(dataUrl);
    } catch {
      setQrError("Could not generate QR code. Please use Share Link instead.");
    }
  };

  const handleWhatsAppShare = () => {
    const hash = encodeDraftHash(values, {
      showPhotoBox,
      showThumbprints,
      customBody,
    });
    const shareUrl = `${window.location.origin}${window.location.pathname}${hash}`;
    const msg = `${procedure.title.ne} (${procedure.title.en})\nOpenNivedan बाट तयार निवेदन खोल्नुहोस् र प्रिन्ट गर्नुहोस्:\n${shareUrl}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyShareLink = async () => {
    const hash = encodeDraftHash(values, {
      showPhotoBox,
      showThumbprints,
      customBody,
    });
    const shareUrl = `${window.location.origin}${window.location.pathname}${hash}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2200);
  };

  const handleRepeaterChange = (
    fieldName: string,
    rowIndex: number,
    colKey: string,
    nextVal: string
  ) => {
    const rows = getRepeaterValue(values, fieldName).map((r) => ({ ...r }));
    if (!rows[rowIndex]) return;
    rows[rowIndex][colKey] = romanMode ? transliterateOnSpace(nextVal) : nextVal;
    setValues((prev) => ({ ...prev, [fieldName]: rows }));
    const edited = cellKey(fieldName, rowIndex, colKey);
    forgetSampleKeys((key) => key === edited);
  };

  const handleRepeaterAdd = (field: FormField) => {
    const rows = [...getRepeaterValue(values, field.name)];
    const blank: Record<string, string> = {};
    for (const col of field.columns ?? []) {
      blank[col.key] = "";
    }
    rows.push(blank);
    setValues((prev) => ({ ...prev, [field.name]: rows }));
  };

  const handleRepeaterRemove = (fieldName: string, rowIndex: number) => {
    const rows = getRepeaterValue(values, fieldName).filter(
      (_, i) => i !== rowIndex
    );
    setValues((prev) => ({ ...prev, [fieldName]: rows }));
    // Row numbers shift, so stop treating this table's cells as samples
    forgetSampleKeys((key) => key.startsWith(`${fieldName}.`));
  };

  return (
    <div className="animate-panel print-reset-layout grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* LEFT PANEL: Dynamic Form + Optional AI Helper */}
      <div className="no-print min-w-0 space-y-5 lg:col-span-5">
        {loadedFromShare && (
          <div className="flex items-start justify-between gap-2 rounded-xl border border-navy/25 bg-navy-tint px-4 py-2.5 text-xs font-medium text-navy-text">
            <span>{t(UI_COPY.sharedBanner, locale)}</span>
            <button
              type="button"
              onClick={() => setLoadedFromShare(false)}
              aria-label="Dismiss banner"
              className="shrink-0 rounded p-0.5 hover:bg-navy/10 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {backupCount > 0 && (
          <div
            role="status"
            className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-ink"
          >
            <p>{t(UI_COPY.backupBanner, locale)}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleRestoreBackup}
                className="rounded-lg bg-navy px-3 py-1.5 font-semibold text-white hover:bg-navy/90 cursor-pointer"
              >
                {t(UI_COPY.backupRestore, locale)}
              </button>
              <button
                type="button"
                onClick={handleDeleteBackups}
                className="rounded-lg border border-stone-border px-3 py-1.5 text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer"
              >
                {t(UI_COPY.backupDelete, locale)}
              </button>
            </div>
          </div>
        )}

        <GeminiCopilotBox
          procedure={procedure}
          currentValues={values}
          customBody={customBody}
          onApplyFields={applyFields}
          onApplyCustomBody={(body) => setCustomBody(body)}
          onClearCustomBody={() => setCustomBody(null)}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
          {/* Completion Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-ink tabular-nums">
                {fmt(requiredStats.filled)} / {fmt(requiredStats.total)}{" "}
                <span className="font-normal text-ink-muted">
                  {t(UI_COPY.requiredFilled, locale)}
                </span>
              </span>
              <span className="font-semibold text-navy-text tabular-nums">
                {fmt(requiredStats.pct)}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  requiredStats.pct === 100 ? "bg-verified" : "bg-navy"
                }`}
                style={{ width: `${requiredStats.pct}%` }}
              />
            </div>
          </div>

          {/* Quick Controls */}
          <div className="flex flex-wrap items-center gap-2 border-b border-stone-border pb-3.5">
            <button
              type="button"
              onClick={handleFillSample}
              className="inline-flex items-center gap-1.5 rounded-lg bg-crimson-tint px-3 py-1.5 text-xs font-semibold text-crimson-text transition-colors hover:bg-crimson hover:text-white cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t(UI_COPY.fillSample, locale)}
            </button>
            <button
              type="button"
              onClick={handleClearForm}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-border px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-subtle hover:text-ink cursor-pointer"
            >
              <Eraser className="h-3.5 w-3.5" />
              {t(UI_COPY.clearForm, locale)}
            </button>

            <button
              type="button"
              onClick={handleSaveProfile}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-border px-2.5 py-1.5 text-xs font-medium text-navy-text transition-colors hover:bg-navy-tint cursor-pointer"
              title="Remember name, address, citizenship & phone across all procedures"
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              {t(UI_COPY.saveProfile, locale)}
            </button>

            {hasSavedProfile && (
              <button
                type="button"
                onClick={handleAutofillProfile}
                className="inline-flex items-center gap-1 rounded-lg bg-navy-tint px-2.5 py-1.5 text-xs font-semibold text-navy-text transition-colors hover:bg-navy hover:text-white cursor-pointer"
              >
                <UserCheck className="h-3.5 w-3.5" />
                {t(UI_COPY.autofillProfile, locale)}
              </button>
            )}
          </div>

          {profileNotice && (
            <div className="mt-2.5 rounded-lg bg-verified-tint px-3 py-1.5 text-xs font-medium text-verified">
              {profileNotice}
            </div>
          )}

          {/* Typing Helpers */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-subtle/70 px-3 py-2 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-ink">
              <input
                type="checkbox"
                checked={romanMode}
                onChange={(e) => setRomanMode(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-navy"
              />
              <Languages className="h-3.5 w-3.5 text-navy-text" />
              <span>{t(UI_COPY.romanTyping, locale)}</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-ink-muted">
              <input
                type="checkbox"
                checked={convertDigits}
                onChange={(e) => setConvertDigits(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-crimson"
              />
              <span>{t(UI_COPY.nepaliDigits, locale)}</span>
            </label>
          </div>

          {/* Dynamic Field Sections */}
          <div className="mt-5 space-y-6">
            {groupedSections.map((group) => (
              <fieldset key={group.key} className="space-y-3.5">
                <legend className="text-xs font-bold uppercase tracking-wider text-navy-text">
                  {t(UI_COPY.sectionLabels[group.key], locale)}
                </legend>

                {group.fields.map((field) => {
                  const id = `field-${field.name}`;
                  const strVal =
                    typeof values[field.name] === "string"
                      ? (values[field.name] as string)
                      : "";

                  if (field.type === "repeater") {
                    const rows = getRepeaterValue(values, field.name);
                    const cols = field.columns ?? [];
                    return (
                      <div key={field.name} className="space-y-2.5 pt-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-ink">
                            {t(field.label, locale)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRepeaterAdd(field)}
                            className="inline-flex items-center gap-1 rounded-md bg-navy-tint px-2.5 py-1 text-[11px] font-semibold text-navy-text hover:bg-navy hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                            {t(UI_COPY.addRow, locale)}
                          </button>
                        </div>

                        {rows.map((row, rIdx) => (
                          <div
                            key={rIdx}
                            className="space-y-2 rounded-lg border border-stone-border bg-paper p-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-semibold text-ink-muted">
                                #{rIdx + 1}
                              </span>
                              {rows.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRepeaterRemove(field.name, rIdx)
                                  }
                                  className="inline-flex items-center gap-1 text-[11px] font-medium text-crimson-text hover:underline cursor-pointer"
                                >
                                  <Trash2 className="h-3 w-3" />
                                  {t(UI_COPY.removeRow, locale)}
                                </button>
                              )}
                            </div>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {cols.map((col) => (
                                <div key={col.key}>
                                  <label className="mb-0.5 block text-[11px] font-medium text-ink-muted">
                                    {t(col.label, locale)}
                                  </label>
                                  <input
                                    type="text"
                                    value={row[col.key] ?? ""}
                                    onFocus={() => {
                                      const cellVal = row[col.key] ?? "";
                                      const key = cellKey(
                                        field.name,
                                        rIdx,
                                        col.key
                                      );
                                      if (isUntouchedExample(key, cellVal)) {
                                        handleRepeaterChange(
                                          field.name,
                                          rIdx,
                                          col.key,
                                          ""
                                        );
                                      }
                                    }}
                                    onChange={(e) =>
                                      handleRepeaterChange(
                                        field.name,
                                        rIdx,
                                        col.key,
                                        e.target.value
                                      )
                                    }
                                    placeholder={col.placeholder}
                                    className="font-devanagari h-9 w-full rounded-md border border-stone-strong bg-surface px-2.5 text-xs text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:outline-none"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  }

                  const hasLatin =
                    field.type === "text" && /[A-Za-z]{2,}/.test(strVal);

                  return (
                    <div key={field.name}>
                      <label
                        htmlFor={id}
                        className="mb-1 flex items-center justify-between text-xs font-semibold text-ink"
                      >
                        <span>
                          {t(field.label, locale)}
                          {field.required && (
                            <span className="ml-0.5 text-crimson-text">*</span>
                          )}
                        </span>
                        {field.type === "date_bs" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateField(
                                field.name,
                                getTodayBS(convertDigits),
                                false
                              )
                            }
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-navy-text hover:underline cursor-pointer"
                          >
                            <Calendar className="h-3 w-3" />
                            {t(UI_COPY.todayBS, locale)}
                          </button>
                        )}
                      </label>

                      {field.type === "select" ? (
                        <select
                          id={id}
                          value={strVal}
                          onChange={(e) =>
                            updateField(field.name, e.target.value, false)
                          }
                          className="font-devanagari h-10 w-full rounded-lg border border-stone-strong bg-paper px-3 text-sm text-ink focus:border-crimson focus:outline-none"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {t(opt.label, locale)}
                            </option>
                          ))}
                        </select>
                      ) : field.type === "date_bs" ? (
                        <BsDatePicker
                          id={id}
                          value={strVal}
                          placeholder={
                            field.placeholder
                              ? t(field.placeholder, locale)
                              : undefined
                          }
                          convertDigits={convertDigits}
                          locale={locale}
                          onChange={(nextVal) =>
                            updateField(field.name, nextVal, false)
                          }
                        />
                      ) : field.type === "textarea" ? (
                        <textarea
                          id={id}
                          rows={3}
                          value={strVal}
                          onFocus={() => {
                            if (isUntouchedExample(field.name, strVal)) {
                              updateField(field.name, "", false);
                            }
                          }}
                          onChange={(e) =>
                            updateField(field.name, e.target.value, true)
                          }
                          placeholder={
                            field.placeholder
                              ? t(field.placeholder, locale)
                              : undefined
                          }
                          className="font-devanagari w-full rounded-lg border border-stone-strong bg-paper p-2.5 text-sm text-ink placeholder:text-ink-muted/65 focus:border-crimson focus:outline-none"
                        />
                      ) : (
                        <div className="relative">
                          <input
                            id={id}
                            type="text"
                            value={strVal}
                            onFocus={() => {
                              setFocusedField(field.name);
                              if (isUntouchedExample(field.name, strVal)) {
                                updateField(field.name, "", false);
                              }
                            }}
                            onBlur={() =>
                              window.setTimeout(
                                () =>
                                  setFocusedField((cur) =>
                                    cur === field.name ? null : cur
                                  ),
                                120
                              )
                            }
                            onChange={(e) =>
                              updateField(
                                field.name,
                                e.target.value,
                                field.type === "text"
                              )
                            }
                            placeholder={
                              field.placeholder
                                ? t(field.placeholder, locale)
                                : undefined
                            }
                            className={`font-devanagari h-10 w-full rounded-lg border border-stone-strong bg-paper px-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-crimson focus:outline-none ${
                              hasLatin ? "pr-11" : ""
                            }`}
                          />
                          {hasLatin && (
                            <button
                              type="button"
                              onClick={() => handleConvertFieldNow(field.name)}
                              title="Convert Romanized text to Nepali Unicode"
                              className="font-devanagari absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md bg-navy-tint px-2 py-1 text-[11px] font-bold text-navy-text transition-colors hover:bg-navy hover:text-white cursor-pointer"
                            >
                              {t(UI_COPY.convertNow, locale)}
                            </button>
                          )}
                          {romanMode &&
                            focusedField === field.name &&
                            (() => {
                              const word = extractTrailingRomanWord(strVal);
                              const cands = word
                                ? getNepaliCandidates(word, 4)
                                : [];
                              if (cands.length === 0) return null;
                              return (
                                <div className="mt-1.5 flex flex-wrap items-center gap-1 rounded-lg border border-navy/25 bg-navy-tint/60 px-2 py-1">
                                  {cands.map((cand, idx) => (
                                    <button
                                      key={cand}
                                      type="button"
                                      onMouseDown={(e) => {
                                        e.preventDefault();
                                        updateField(
                                          field.name,
                                          replaceTrailingWord(strVal, cand),
                                          false
                                        );
                                      }}
                                      className={`font-devanagari rounded px-2 py-0.5 text-xs font-medium cursor-pointer ${
                                        idx === 0
                                          ? "bg-navy text-white"
                                          : "bg-surface text-ink border border-stone-border hover:border-navy"
                                      }`}
                                    >
                                      {cand}
                                    </button>
                                  ))}
                                </div>
                              );
                            })()}
                        </div>
                      )}
                    </div>
                  );
                })}
              </fieldset>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Sticky Action Bar + Live A4 Preview */}
      <div className="print-reset-layout min-w-0 lg:sticky lg:top-20 lg:col-span-7">
        {/* Export Action Toolbar */}
        <div className="no-print mb-3 space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-lg bg-crimson px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-crimson-hover cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                {t(UI_COPY.btnPrint, locale)}
              </button>
              <button
                type="button"
                onClick={handlePrintBlank}
                title="Print a clean empty A4 form with dotted lines to fill by pen"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-strong bg-paper px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-subtle cursor-pointer"
              >
                <FileMinus className="h-3.5 w-3.5" />
                {t(UI_COPY.printBlank, locale)}
              </button>
              <button
                type="button"
                onClick={handleCopyUnicode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-strong bg-paper px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-subtle cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-verified" />
                    <span className="text-verified">
                      {t(UI_COPY.btnCopied, locale)}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {t(UI_COPY.btnCopy, locale)}
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleWhatsAppShare}
                title="Send filled draft link on WhatsApp to parents or a print shop"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D] cursor-pointer"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t(UI_COPY.shareWhatsApp, locale)}
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                title="Copy a zero-backend link containing your filled draft"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-border bg-paper px-3 py-2 text-xs font-semibold text-navy-text transition-colors hover:bg-navy-tint cursor-pointer"
              >
                {shareCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-verified" />
                    <span className="text-verified">
                      {t(UI_COPY.shareCopied, locale)}
                    </span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    {t(UI_COPY.shareLink, locale)}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleToggleQr}
                title="Generate a scannable QR code to open this draft on your phone"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  qrOpen
                    ? "border-navy bg-navy text-white"
                    : "border-stone-border bg-paper text-navy-text hover:bg-navy-tint"
                }`}
              >
                <QrCode className="h-3.5 w-3.5" />
                {t(UI_COPY.qrToPhone, locale)}
              </button>
              <button
                type="button"
                disabled={exportingDocx}
                onClick={handleDownloadDocx}
                className="inline-flex items-center gap-1.5 rounded-lg border border-navy/30 bg-navy-tint px-3 py-2 text-xs font-semibold text-navy-text transition-colors hover:bg-navy hover:text-white disabled:opacity-60 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                {exportingDocx ? "Generating..." : t(UI_COPY.btnDocx, locale)}
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-border bg-paper px-3 py-2 text-xs font-semibold text-ink-muted transition-colors hover:bg-subtle hover:text-ink cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                {t(UI_COPY.btnTxt, locale)}
              </button>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-ink-muted">
            {t(UI_COPY.sharePrivacy, locale)}
          </p>

          {qrOpen && (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-navy/25 bg-navy-tint/60 p-4 text-center">
              <div className="flex w-full items-center justify-between text-xs font-semibold text-navy-text">
                <span>{t(UI_COPY.qrTitle, locale)}</span>
                <button
                  type="button"
                  onClick={() => setQrOpen(false)}
                  aria-label="Close QR panel"
                  className="rounded p-0.5 hover:bg-navy/10 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {qrDataUrl ? (
                <div className="rounded-lg bg-white p-2 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrDataUrl}
                    alt="QR code containing draft link"
                    width={200}
                    height={200}
                    className="h-[180px] w-[180px]"
                  />
                </div>
              ) : qrError ? (
                <p className="text-xs text-crimson-text">{qrError}</p>
              ) : (
                <p className="text-xs text-ink-muted">Generating QR...</p>
              )}
              <p className="max-w-sm text-[11px] text-ink-muted">
                {t(UI_COPY.qrHelp, locale)}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-border pt-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              {procedure.layout === "nivedan" && (
                <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-ink-muted hover:text-ink">
                  <input
                    type="checkbox"
                    checked={showPhotoBox}
                    onChange={(e) => setShowPhotoBox(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-navy"
                  />
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>{t(UI_COPY.photoBoxLabel, locale)}</span>
                </label>
              )}

              <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-ink-muted hover:text-ink">
                <input
                  type="checkbox"
                  checked={showThumbprints}
                  onChange={(e) => setShowThumbprints(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-crimson"
                />
                <Fingerprint className="h-3.5 w-3.5" />
                <span>{t(UI_COPY.thumbprintLabel, locale)}</span>
              </label>
            </div>

            {requiredStats.filled < requiredStats.total && (
              <span className="hidden text-[11px] text-ink-muted sm:inline">
                {t(UI_COPY.clickMissingTip, locale)}
              </span>
            )}

            <div
              role="group"
              aria-label="Preview zoom"
              className="ml-auto inline-flex items-center rounded-md border border-stone-border bg-paper p-0.5 text-[11px] font-semibold"
            >
              <button
                type="button"
                onClick={() => setPreviewZoom(85)}
                className={`rounded px-2 py-0.5 cursor-pointer transition-colors ${
                  previewZoom === 85
                    ? "bg-navy text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                85%
              </button>
              <button
                type="button"
                onClick={() => setPreviewZoom(100)}
                className={`rounded px-2 py-0.5 cursor-pointer transition-colors ${
                  previewZoom === 100
                    ? "bg-navy text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                100%
              </button>
            </div>
          </div>
        </div>

        {/* Live A4 Sheet on Tactile Drafting Desk Mat */}
        <div className="desk-surface print-reset-layout overflow-x-auto p-4 sm:p-6">
          <div
            className="print-zoom-reset mx-auto origin-top transition-transform duration-200"
            style={
              previewZoom === 85
                ? { transform: "scale(0.85)", width: "100%" }
                : undefined
            }
          >
            <NivedanA4Preview
              procedure={procedure}
              values={
                blankPrintMode
                  ? buildInitialValues(procedure, "default")
                  : values
              }
              convertDigits={convertDigits}
              customBody={blankPrintMode ? null : customBody}
              showPhotoBox={showPhotoBox}
              showThumbprints={showThumbprints}
              onFocusField={handleFocusField}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
