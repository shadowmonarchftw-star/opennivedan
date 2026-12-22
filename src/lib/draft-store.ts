import type { FormValues, Procedure } from "./types";

export interface StoredDraft {
  values: FormValues;
  customBody: string | null;
}

const bodyKey = (draftKey: string) => `${draftKey}:body`;
const backupKey = (draftKey: string) => `${draftKey}:backup`;

export function readDraft(draftKey: string): StoredDraft | null {
  const raw = window.localStorage.getItem(draftKey);
  if (!raw) return null;
  const values = JSON.parse(raw) as FormValues;
  if (!values || typeof values !== "object") return null;
  return { values, customBody: window.localStorage.getItem(bodyKey(draftKey)) };
}

export function writeDraft(draftKey: string, draft: StoredDraft): void {
  window.localStorage.setItem(draftKey, JSON.stringify(draft.values));
  if (draft.customBody) {
    window.localStorage.setItem(bodyKey(draftKey), draft.customBody);
  } else {
    window.localStorage.removeItem(bodyKey(draftKey));
  }
}

// Drafts set aside when a shared link is opened. A list, so opening several
// links in a row never discards anything.
export function readBackups(draftKey: string): StoredDraft[] {
  try {
    const parsed = JSON.parse(
      window.localStorage.getItem(backupKey(draftKey)) ?? "[]"
    );
    return Array.isArray(parsed) ? (parsed as StoredDraft[]) : [];
  } catch {
    return [];
  }
}

export function writeBackups(draftKey: string, backups: StoredDraft[]): void {
  if (backups.length > 0) {
    window.localStorage.setItem(backupKey(draftKey), JSON.stringify(backups));
  } else {
    window.localStorage.removeItem(backupKey(draftKey));
  }
}

// True when the draft holds something the user entered, ignoring untouched
// defaults and the letter date that is filled in automatically.
export function hasUserContent(
  procedure: Procedure,
  draft: StoredDraft
): boolean {
  if (draft.customBody?.trim()) return true;
  const autoDate = procedure.fields.find((f) => f.type === "date_bs")?.name;
  return procedure.fields.some((field) => {
    if (field.name === autoDate) return false;
    const value = draft.values[field.name];
    if (Array.isArray(value)) {
      return value.some((row) => Object.values(row).some((cell) => cell.trim()));
    }
    return Boolean(value?.trim()) && value !== (field.defaultValue ?? "");
  });
}
