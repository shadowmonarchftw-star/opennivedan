import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Procedure, ProcedureCategory, ServiceMode } from "./types";

const VALID_SERVICE_MODES = new Set<ServiceMode>([
  "nivedan",
  "online_portal",
  "anusuchi",
]);

const PROCEDURES_DIR = path.join(process.cwd(), "content", "procedures");

const CATEGORY_ORDER: Record<ProcedureCategory, number> = {
  ward: 1,
  land: 2,
  citizenship: 3,
  tax: 4,
  rent: 5,
  education: 6,
  employment: 7,
};

export function getAllProcedureSlugs(): string[] {
  if (!fs.existsSync(PROCEDURES_DIR)) {
    return [];
  }
  return fs
    .readdirSync(PROCEDURES_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getProcedureBySlug(slug: string): Procedure | undefined {
  const filePath = path.join(PROCEDURES_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return undefined;
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  const serviceMode: ServiceMode = VALID_SERVICE_MODES.has(data.serviceMode)
    ? (data.serviceMode as ServiceMode)
    : "nivedan";

  const procedure: Procedure = {
    slug: String(data.slug || slug),
    category: data.category as ProcedureCategory,
    layout: data.layout === "agreement" ? "agreement" : "nivedan",
    serviceMode,
    title: data.title,
    summary: data.summary,
    office: data.office,
    estimatedTime: data.estimatedTime,
    officialFee: data.officialFee,
    officialPortal:
      data.officialPortal && typeof data.officialPortal.url === "string"
        ? data.officialPortal
        : undefined,
    lastVerified: String(data.lastVerified || ""),
    githubEditPath: `content/procedures/${slug}.md`,
    aiExample: data.aiExample,
    documents: Array.isArray(data.documents) ? data.documents : [],
    steps: Array.isArray(data.steps) ? data.steps : [],
    notes: Array.isArray(data.notes) ? data.notes : [],
    fields: Array.isArray(data.fields) ? data.fields : [],
    nivedan: data.nivedan,
    bodyTemplate: content.trim(),
  };

  return procedure;
}

export function getAllProcedures(): Procedure[] {
  return getAllProcedureSlugs()
    .map((slug) => getProcedureBySlug(slug))
    .filter((proc): proc is Procedure => Boolean(proc))
    .sort((a, b) => {
      const orderDiff =
        (CATEGORY_ORDER[a.category] ?? 99) - (CATEGORY_ORDER[b.category] ?? 99);
      if (orderDiff !== 0) return orderDiff;
      return a.title.en.localeCompare(b.title.en);
    });
}
