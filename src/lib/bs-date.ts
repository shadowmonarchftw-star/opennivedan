import NepaliDate, { dateConfigMap } from "nepali-date-converter";

const NEPALI_DIGIT_MAP: Record<string, string> = {
  "0": "०",
  "1": "१",
  "2": "२",
  "3": "३",
  "4": "४",
  "5": "५",
  "6": "६",
  "7": "७",
  "8": "८",
  "9": "९",
};

const ASCII_DIGIT_MAP: Record<string, string> = {
  "०": "0",
  "१": "1",
  "२": "2",
  "३": "3",
  "४": "4",
  "५": "5",
  "६": "6",
  "७": "7",
  "८": "8",
  "९": "9",
};

export const NEPALI_MONTHS = [
  { ne: "वैशाख", en: "Baisakh" },
  { ne: "जेठ", en: "Jestha" },
  { ne: "असार", en: "Asar" },
  { ne: "साउन", en: "Shrawan" },
  { ne: "भदौ", en: "Bhadra" },
  { ne: "असोज", en: "Ashoj" },
  { ne: "कात्तिक", en: "Kartik" },
  { ne: "मंसिर", en: "Mangsir" },
  { ne: "पुस", en: "Poush" },
  { ne: "माघ", en: "Magh" },
  { ne: "फागुन", en: "Falgun" },
  { ne: "चैत", en: "Chaitra" },
];

const CONFIG_MONTH_KEYS = [
  "Baisakh",
  "Jestha",
  "Asar",
  "Shrawan",
  "Bhadra",
  "Aswin",
  "Kartik",
  "Mangsir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra",
] as const;

export const NEPALI_WEEKDAYS = [
  { ne: "आइतबार", en: "Sunday" },
  { ne: "सोमबार", en: "Monday" },
  { ne: "मंगलबार", en: "Tuesday" },
  { ne: "बुधबार", en: "Wednesday" },
  { ne: "बिहीबार", en: "Thursday" },
  { ne: "शुक्रबार", en: "Friday" },
  { ne: "शनिबार", en: "Saturday" },
];

export const MIN_BS_YEAR = 2000;
export const MAX_BS_YEAR = 2090;

export const BS_YEARS: number[] = Object.keys(dateConfigMap)
  .map(Number)
  .filter((y) => y >= MIN_BS_YEAR && y <= MAX_BS_YEAR)
  .sort((a, b) => a - b);

// Preserved lookup table for full BS 2000–2090 (1943–2034 AD)
export const BS_CALENDAR_DAYS: Record<number, number[]> = Object.fromEntries(
  BS_YEARS.map((year) => {
    const cfg = dateConfigMap[year] as Record<string, number>;
    return [year, CONFIG_MONTH_KEYS.map((key) => cfg[key] ?? 30)];
  })
);

export function toNepaliDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => NEPALI_DIGIT_MAP[d] ?? d);
}

export function fromNepaliDigits(input: string): string {
  return String(input).replace(/[०-९]/g, (d) => ASCII_DIGIT_MAP[d] ?? d);
}

export function getDaysInBSMonth(year: number, month: number): number {
  const row = BS_CALENDAR_DAYS[year];
  if (!row || month < 1 || month > 12) return 30;
  return row[month - 1];
}

export function parseBSDate(
  input: string
): { year: number; month: number; day: number } | null {
  const ascii = fromNepaliDigits(input.trim());
  const match = /^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/.exec(ascii);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 32) return null;
  return { year, month, day };
}

export function adToBS(date: Date): { year: number; month: number; day: number } {
  const normalized = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  try {
    const nd = NepaliDate.fromAD(normalized);
    return {
      year: nd.getYear(),
      month: nd.getMonth() + 1,
      day: nd.getDate(),
    };
  } catch {
    const minDate = new NepaliDate(MIN_BS_YEAR, 0, 1).toJsDate();
    if (normalized < minDate) {
      return { year: MIN_BS_YEAR, month: 1, day: 1 };
    }
    const maxDay = getDaysInBSMonth(MAX_BS_YEAR, 12);
    return { year: MAX_BS_YEAR, month: 12, day: maxDay };
  }
}

export function formatBSDate(
  bs: { year: number; month: number; day: number },
  useNepaliDigits = true
): string {
  const mm = String(bs.month).padStart(2, "0");
  const dd = String(bs.day).padStart(2, "0");
  const formatted = `${bs.year}/${mm}/${dd}`;
  return useNepaliDigits ? toNepaliDigits(formatted) : formatted;
}

export function getTodayBS(useNepaliDigits = true): string {
  return formatBSDate(adToBS(new Date()), useNepaliDigits);
}

export function bsToAD(year: number, month: number, day: number): Date | null {
  const months = BS_CALENDAR_DAYS[year];
  if (!months || month < 1 || month > 12) return null;
  const maxDay = months[month - 1];
  if (day < 1 || day > maxDay) return null;

  try {
    const jsDate = new NepaliDate(year, month - 1, day).toJsDate();
    return new Date(jsDate.getFullYear(), jsDate.getMonth(), jsDate.getDate());
  } catch {
    return null;
  }
}

export function formatADDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatBSLong(
  bs: { year: number; month: number; day: number },
  adDate: Date
): string {
  const monthName = NEPALI_MONTHS[bs.month - 1]?.ne ?? "";
  const weekday = NEPALI_WEEKDAYS[adDate.getDay()]?.ne ?? "";
  return `${toNepaliDigits(bs.day)} ${monthName} ${toNepaliDigits(bs.year)}, ${weekday}`;
}

export function formatADLong(date: Date): string {
  const weekday = NEPALI_WEEKDAYS[date.getDay()]?.en ?? "";
  return `${formatADDate(date)} (${weekday})`;
}
