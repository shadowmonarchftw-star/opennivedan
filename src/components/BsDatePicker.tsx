"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar } from "lucide-react";
import {
  BS_YEARS,
  NEPALI_MONTHS,
  adToBS,
  formatBSDate,
  getDaysInBSMonth,
  parseBSDate,
  toNepaliDigits,
} from "@/lib/bs-date";
import type { Locale } from "@/lib/types";

interface BsDatePickerProps {
  id: string;
  value: string;
  placeholder?: string;
  convertDigits: boolean;
  locale: Locale;
  onChange: (nextValue: string) => void;
}

export function BsDatePicker({
  id,
  value,
  placeholder,
  convertDigits,
  locale,
  onChange,
}: BsDatePickerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const todayBS = adToBS(new Date());
  const parsed = parseBSDate(value);
  const initialYear =
    parsed && BS_YEARS.includes(parsed.year) ? parsed.year : todayBS.year;
  const initialMonth = parsed ? parsed.month : todayBS.month;

  const [viewYear, setViewYear] = useState<number>(initialYear);
  const [viewMonth, setViewMonth] = useState<number>(initialMonth);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggle = () => {
    if (!open) {
      const curr = parseBSDate(value);
      if (curr && BS_YEARS.includes(curr.year)) {
        setViewYear(curr.year);
        setViewMonth(curr.month);
      } else {
        setViewYear(todayBS.year);
        setViewMonth(todayBS.month);
      }
    }
    setOpen((prev) => !prev);
  };

  const handleSelectDay = (day: number) => {
    onChange(formatBSDate({ year: viewYear, month: viewMonth, day }, convertDigits));
    setOpen(false);
  };

  const daysCount = getDaysInBSMonth(viewYear, viewMonth);
  const fmt = (n: number) => (convertDigits ? toNepaliDigits(n) : String(n));

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? "२०८३/०९/०७"}
          className="font-devanagari h-10 w-full rounded-lg border border-stone-strong bg-paper px-3 pr-10 text-sm text-ink placeholder:text-ink-muted/65 focus:border-crimson focus:outline-none"
        />
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={open}
          aria-label="Open Bikram Sambat calendar picker"
          title="Open B.S. Calendar"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-navy-text transition-colors hover:bg-navy-tint cursor-pointer"
        >
          <Calendar className="h-4 w-4" />
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Bikram Sambat date picker"
          className="absolute left-0 top-11 z-50 w-72 rounded-xl border border-stone-strong bg-surface p-3 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2.5">
            <select
              aria-label="Bikram Sambat Year"
              value={viewYear}
              onChange={(e) => setViewYear(Number(e.target.value))}
              className="font-devanagari h-8 flex-1 rounded-md border border-stone-border bg-paper px-2 text-xs font-semibold text-ink focus:border-navy focus:outline-none"
            >
              {BS_YEARS.map((y) => (
                <option key={y} value={y}>
                  {fmt(y)}
                </option>
              ))}
            </select>

            <select
              aria-label="Bikram Sambat Month"
              value={viewMonth}
              onChange={(e) => setViewMonth(Number(e.target.value))}
              className="font-devanagari h-8 flex-1 rounded-md border border-stone-border bg-paper px-2 text-xs font-semibold text-ink focus:border-navy focus:outline-none"
            >
              {NEPALI_MONTHS.map((m, idx) => (
                <option key={m.en} value={idx + 1}>
                  {locale === "ne" ? m.ne : `${m.ne} (${m.en})`}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: daysCount }).map((_, idx) => {
              const day = idx + 1;
              const isSelected =
                parsed?.year === viewYear &&
                parsed?.month === viewMonth &&
                parsed?.day === day;
              const isToday =
                todayBS.year === viewYear &&
                todayBS.month === viewMonth &&
                todayBS.day === day;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`font-devanagari flex h-8 items-center justify-center rounded-md text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                    isSelected
                      ? "bg-crimson text-white font-bold"
                      : isToday
                      ? "border border-navy bg-navy-tint text-navy-text font-bold"
                      : "text-ink hover:bg-subtle"
                  }`}
                >
                  {fmt(day)}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center justify-between border-t border-stone-border pt-2">
            <button
              type="button"
              onClick={() => {
                onChange(formatBSDate(todayBS, convertDigits));
                setOpen(false);
              }}
              className="text-xs font-semibold text-navy-text hover:underline cursor-pointer"
            >
              {locale === "ne" ? "आज (वि.सं.)" : "Today (B.S.)"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-ink-muted hover:text-ink cursor-pointer"
            >
              {locale === "ne" ? "बन्द गर्नुहोस्" : "Close"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
