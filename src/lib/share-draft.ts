import type { FormValues } from "./types";

export interface SharedDraftPayload {
  v: FormValues;
  p?: boolean; // showPhotoBox
  t?: boolean; // showThumbprints
  b?: string; // customBody
}

const HASH_PREFIX = "#draft=";

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(b64url: string): Uint8Array {
  const padded = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + "=".repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeDraftHash(
  values: FormValues,
  options?: {
    showPhotoBox?: boolean;
    showThumbprints?: boolean;
    customBody?: string | null;
  }
): string {
  const payload: SharedDraftPayload = { v: values };
  if (options?.showPhotoBox) payload.p = true;
  if (options?.showThumbprints) payload.t = true;
  if (options?.customBody) payload.b = options.customBody;

  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  return HASH_PREFIX + bytesToBase64Url(bytes);
}

export function decodeDraftHash(hash: string): {
  values: FormValues;
  showPhotoBox?: boolean;
  showThumbprints?: boolean;
  customBody?: string;
} | null {
  if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
  const encoded = hash.slice(HASH_PREFIX.length).trim();
  if (!encoded) return null;

  try {
    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<SharedDraftPayload>;
    if (!parsed || typeof parsed !== "object" || !parsed.v || typeof parsed.v !== "object") {
      return null;
    }
    return {
      values: parsed.v as FormValues,
      showPhotoBox: Boolean(parsed.p),
      showThumbprints: Boolean(parsed.t),
      ...(typeof parsed.b === "string" && parsed.b ? { customBody: parsed.b } : {}),
    };
  } catch {
    return null;
  }
}
