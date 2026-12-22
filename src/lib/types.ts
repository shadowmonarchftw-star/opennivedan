export type Locale = "en" | "ne";

export interface LocalizedText {
  en: string;
  ne: string;
}

export type ProcedureCategory =
  | "ward"
  | "land"
  | "citizenship"
  | "tax"
  | "rent"
  | "education"
  | "employment";

export type FieldType = "text" | "textarea" | "select" | "date_bs" | "repeater";

export interface FieldOption {
  value: string;
  label: LocalizedText;
}

export interface RepeaterColumn {
  key: string;
  label: LocalizedText;
  placeholder?: string;
}

export interface FormField {
  name: string;
  label: LocalizedText;
  section: "office" | "applicant" | "details" | "parties" | "terms";
  type: FieldType;
  placeholder?: LocalizedText;
  defaultValue?: string;
  sampleValue: string | Record<string, string>[];
  required?: boolean;
  options?: FieldOption[];
  columns?: RepeaterColumn[];
}

export interface ChecklistItem {
  id: string;
  required: boolean;
  title: LocalizedText;
  note?: LocalizedText;
}

export interface ProcessStep {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface TapasilKeyValueRow {
  label: string;
  value: string;
}

export interface NivedanLetterConfig {
  dateField: string;
  recipientLines: string[];
  subject: string;
  salutation: string;
  closingLabel: string;
  applicantSignatureLines: string[];
  tapasilTitle?: string;
  tapasilType?: "key-value" | "table";
  tapasilRows?: TapasilKeyValueRow[];
  tapasilRepeaterField?: string;
  attachments?: string[];
}

export interface AgreementConfig {
  title: string;
  dateField: string;
  partyOneTitle: string;
  partyOneLines: string[];
  partyTwoTitle: string;
  partyTwoLines: string[];
  witnessLabel: string;
  witnessCount?: number;
}

export type NivedanConfig = NivedanLetterConfig | AgreementConfig;

export interface OfficialPortal {
  label: LocalizedText;
  url: string;
}

export type ServiceMode = "nivedan" | "online_portal" | "anusuchi";

export interface Procedure {
  slug: string;
  category: ProcedureCategory;
  layout: "nivedan" | "agreement";
  serviceMode: ServiceMode;
  title: LocalizedText;
  summary: LocalizedText;
  office: LocalizedText;
  estimatedTime: LocalizedText;
  officialFee: LocalizedText;
  officialPortal?: OfficialPortal;
  lastVerified: string; // YYYY-MM-DD, or "" when nobody has checked it
  githubEditPath: string;
  aiExample?: LocalizedText;
  documents: ChecklistItem[];
  steps: ProcessStep[];
  notes: LocalizedText[];
  fields: FormField[];
  nivedan: NivedanConfig;
  bodyTemplate: string;
}

export type FormValues = Record<string, string | Record<string, string>[]>;

export function isAgreementConfig(
  layout: Procedure["layout"],
  config: NivedanConfig
): config is AgreementConfig {
  return layout === "agreement" && "partyOneTitle" in config;
}
