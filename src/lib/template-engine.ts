import { toNepaliDigits } from "./bs-date";
import { isAgreementConfig, type FormValues, type Procedure } from "./types";

export type TemplateSegment =
  | { kind: "text"; value: string }
  | { kind: "missing"; field: string; label: string };

export interface SubstituteOptions {
  convertDigits: boolean;
  missingMode: "dots" | "bracket";
  fieldLabels?: Record<string, string>;
}

const TOKEN_REGEX = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;

export function getStringValue(values: FormValues, key: string): string {
  const raw = values[key];
  if (typeof raw === "string") {
    return raw.trim();
  }
  return "";
}

export function getRepeaterValue(
  values: FormValues,
  key: string
): Record<string, string>[] {
  const raw = values[key];
  if (Array.isArray(raw)) {
    return raw;
  }
  return [];
}

export function buildFieldLabelsMap(procedure: Procedure): Record<string, string> {
  const labels: Record<string, string> = {};
  for (const field of procedure.fields) {
    labels[field.name] = field.label.ne;
  }
  return labels;
}

const EXAMPLE_MARKERS = [
  "(उदाहरण)",
  "९८XXXXXXXX",
  "००-००-००-०००००",
  "०००००००००",
  "PA०००००००",
  "०००-०००-०००-०",
  "०००-००००-००",
];

export function isExampleValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed === "०००") return true;
  return EXAMPLE_MARKERS.some((marker) => trimmed.includes(marker));
}

export function buildInitialValues(
  procedure: Procedure,
  mode: "default" | "sample"
): FormValues {
  const values: FormValues = {};
  for (const field of procedure.fields) {
    if (field.type === "repeater") {
      if (mode === "sample" && Array.isArray(field.sampleValue)) {
        values[field.name] = field.sampleValue.map((row) => ({ ...row }));
      } else {
        const emptyRow: Record<string, string> = {};
        for (const col of field.columns ?? []) {
          emptyRow[col.key] = "";
        }
        values[field.name] = [emptyRow];
      }
    } else if (mode === "sample") {
      values[field.name] =
        typeof field.sampleValue === "string" ? field.sampleValue : "";
    } else {
      values[field.name] = field.defaultValue ?? "";
    }
  }
  return values;
}

export function parseTemplateSegments(
  template: string,
  values: FormValues,
  options: { convertDigits: boolean; fieldLabels?: Record<string, string> }
): TemplateSegment[] {
  const segments: TemplateSegment[] = [];
  let lastIndex = 0;

  for (const match of template.matchAll(TOKEN_REGEX)) {
    const start = match.index ?? 0;
    const key = match[1];
    if (start > lastIndex) {
      const slice = template.slice(lastIndex, start);
      segments.push({
        kind: "text",
        value: options.convertDigits ? toNepaliDigits(slice) : slice,
      });
    }

    const val = getStringValue(values, key);
    if (val) {
      segments.push({
        kind: "text",
        value: options.convertDigits ? toNepaliDigits(val) : val,
      });
    } else {
      segments.push({
        kind: "missing",
        field: key,
        label: options.fieldLabels?.[key] ?? key,
      });
    }

    lastIndex = start + match[0].length;
  }

  if (lastIndex < template.length) {
    const tail = template.slice(lastIndex);
    segments.push({
      kind: "text",
      value: options.convertDigits ? toNepaliDigits(tail) : tail,
    });
  }

  return segments;
}

export function substituteTemplate(
  template: string,
  values: FormValues,
  options: SubstituteOptions
): string {
  return template.replace(TOKEN_REGEX, (_match, key: string) => {
    const val = getStringValue(values, key);
    if (val) {
      return options.convertDigits ? toNepaliDigits(val) : val;
    }
    if (options.missingMode === "bracket") {
      const label = options.fieldLabels?.[key] ?? key;
      return `[${label}]`;
    }
    return "....................";
  });
}

export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n/g, " ").trim())
    .filter(Boolean);
}

export function renderPlainTextDocument(
  procedure: Procedure,
  values: FormValues,
  options: { convertDigits: boolean; customBody?: string }
): string {
  const fieldLabels = buildFieldLabelsMap(procedure);
  const sub = (tpl: string) =>
    substituteTemplate(tpl, values, {
      convertDigits: options.convertDigits,
      missingMode: "dots",
      fieldLabels,
    });

  const rawBody = options.customBody?.trim()
    ? options.customBody
    : procedure.bodyTemplate;
  const bodySource =
    !options.customBody?.trim() &&
    rawBody.trim() === "{{body_text}}" &&
    typeof values.body_text === "string" &&
    values.body_text.trim()
      ? values.body_text
      : rawBody;
  const paragraphs = splitParagraphs(bodySource).map(sub);

  if (isAgreementConfig(procedure.layout, procedure.nivedan)) {
    const cfg = procedure.nivedan;
    const dateVal = getStringValue(values, cfg.dateField);
    const formattedDate = dateVal
      ? options.convertDigits
        ? toNepaliDigits(dateVal)
        : dateVal
      : "....................";

    const lines: string[] = [
      cfg.title,
      `मिति: ${formattedDate}`,
      "",
      ...paragraphs.flatMap((p) => [p, ""]),
      `${cfg.partyOneTitle}:`,
      ...cfg.partyOneLines.map(sub),
      "हस्ताक्षर: ............................",
      "",
      `${cfg.partyTwoTitle}:`,
      ...cfg.partyTwoLines.map(sub),
      "हस्ताक्षर: ............................",
      "",
      `${cfg.witnessLabel}:`,
    ];

    const witnessCount = cfg.witnessCount ?? 2;
    for (let i = 1; i <= witnessCount; i++) {
      const num = options.convertDigits ? toNepaliDigits(i) : String(i);
      lines.push(
        `${num}. नाम: ..........................  ठेगाना: ..........................  सही: ................`
      );
    }
    return lines.join("\n");
  }

  const cfg = procedure.nivedan;
  const dateVal = getStringValue(values, cfg.dateField);
  const formattedDate = dateVal
    ? options.convertDigits
      ? toNepaliDigits(dateVal)
      : dateVal
    : "....................";

  const lines: string[] = [
    `मिति: ${formattedDate}`,
    "",
    ...cfg.recipientLines.map(sub),
    "",
    `विषय: ${sub(cfg.subject)}`,
    "",
    sub(cfg.salutation),
    "",
    ...paragraphs.flatMap((p) => [p, ""]),
  ];

  if (cfg.tapasilType === "key-value" && cfg.tapasilRows?.length) {
    lines.push(cfg.tapasilTitle ?? "तपसिल");
    lines.push("----------------------------------------");
    for (const row of cfg.tapasilRows) {
      lines.push(`${row.label}: ${sub(row.value)}`);
    }
    lines.push("");
  }

  if (cfg.tapasilType === "table" && cfg.tapasilRepeaterField) {
    const fieldDef = procedure.fields.find(
      (f) => f.name === cfg.tapasilRepeaterField
    );
    const cols = fieldDef?.columns ?? [];
    const rows = getRepeaterValue(values, cfg.tapasilRepeaterField);
    lines.push(cfg.tapasilTitle ?? "तपसिल");
    lines.push("----------------------------------------");
    if (rows.length > 0) {
      rows.forEach((row, idx) => {
        const sn = options.convertDigits ? toNepaliDigits(idx + 1) : String(idx + 1);
        const cells = cols.map((col) => {
          const val = (row[col.key] ?? "").trim();
          const disp = val
            ? options.convertDigits
              ? toNepaliDigits(val)
              : val
            : "........";
          return `${col.label.ne}: ${disp}`;
        });
        lines.push(`${sn}. ${cells.join(" | ")}`);
      });
    } else {
      lines.push("(विवरण भरिएको छैन)");
    }
    lines.push("");
  }

  if (cfg.attachments?.length) {
    lines.push("संलग्न कागजातहरू:");
    cfg.attachments.forEach((item, idx) => {
      const sn = options.convertDigits ? toNepaliDigits(idx + 1) : String(idx + 1);
      lines.push(`${sn}. ${item}`);
    });
    lines.push("");
  }

  lines.push(sub(cfg.closingLabel));
  lines.push("");
  lines.push("............................");
  lines.push(...cfg.applicantSignatureLines.map(sub));

  return lines.join("\n");
}
