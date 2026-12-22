"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Procedure } from "@/lib/types";
import { NivedanBuilder } from "./NivedanBuilder";

export function CustomNivedanBuilder() {
  const { locale } = useLanguage();

  const customProcedure: Procedure = useMemo(
    () => ({
      slug: "custom-nivedan",
      category: "ward",
      layout: "nivedan",
      serviceMode: "nivedan",
      title: {
        en: "Custom Official Nivedan",
        ne: "खुला / जुनसुकै निवेदन पत्र",
      },
      summary: {
        en: "Write any formal Nepali letter (electricity meter, water supply, school, bank, complaint, office, or committee) with live A4 preview, Roman→नेपाली typing, WhatsApp share, and .docx/PDF export.",
        ne: "बिजुली मिटर, खानेपानी, विद्यालय, बैंक, उजुरी वा अन्य जुनसुकै आधिकारिक नेपाली निवेदन आफैं लेखी प्रिन्ट-रेडी A4, .docx वा PDF मा डाउनलोड गर्नुहोस्।",
      },
      office: {
        en: "Any Office / School / Bank / Ward",
        ne: "कुनै पनि कार्यालय / संस्था / वडा",
      },
      estimatedTime: { en: "Instant", ne: "तुरुन्त तयार" },
      officialFee: { en: "Free", ne: "निःशुल्क" },
      lastVerified: "",
      githubEditPath: "src/components/CustomNivedanBuilder.tsx",
      aiExample: {
        en: "wada karyalaya ma hamro tol ko bato ra dhara marmat garnu paryo bhanera nivedan lekhnu cha",
        ne: "tol ko bato ra batti marmat ko lagi wada ma nivedan lekhnu cha",
      },
      documents: [],
      steps: [],
      notes: [],
      fields: [
        {
          name: "date_bs",
          label: { en: "Date (B.S.)", ne: "मिति (वि.सं.)" },
          section: "office",
          type: "date_bs",
          sampleValue: "२०८३/०९/०७",
          required: true,
        },
        {
          name: "recipient_title",
          label: { en: "Recipient Title", ne: "सम्बोधन पद" },
          section: "office",
          type: "text",
          placeholder: {
            en: "e.g., श्रीमान् वडा अध्यक्षज्यू,",
            ne: "जस्तै: श्रीमान् वडा अध्यक्षज्यू,",
          },
          sampleValue: "श्रीमान् प्रमुखज्यू / अध्यक्षज्यू,",
          required: true,
        },
        {
          name: "office_name",
          label: { en: "Office / Organization Name", ne: "कार्यालय / संस्थाको नाम" },
          section: "office",
          type: "text",
          sampleValue: "सम्बन्धित कार्यालय / संस्थाको नाम (उदाहरण)",
          required: true,
        },
        {
          name: "office_address",
          label: { en: "Office Address / District", ne: "कार्यालयको ठेगाना / जिल्ला" },
          section: "office",
          type: "text",
          sampleValue: "काठमाडौं",
          required: true,
        },
        {
          name: "subject",
          label: { en: "Subject (Bishaya)", ne: "विषय" },
          section: "details",
          type: "text",
          placeholder: {
            en: "e.g., आवश्यक सेवा / सिफारिस उपलब्ध गराइपाउँ ।",
            ne: "जस्तै: खानेपानी / बिजुली / बाटो मर्मत गरिपाउँ ।",
          },
          sampleValue: "आवश्यक सेवा / सहयोग उपलब्ध गराइपाउँ ।",
          required: true,
        },
        {
          name: "salutation",
          label: { en: "Salutation", ne: "सम्बोधन" },
          section: "details",
          type: "text",
          defaultValue: "महोदय,",
          sampleValue: "महोदय,",
          required: true,
        },
        {
          name: "body_text",
          label: {
            en: "Main Letter Body",
            ne: "मुख्य व्यहोरा",
          },
          section: "details",
          type: "textarea",
          placeholder: {
            en: "Start with उपरोक्त सम्बन्धमा... (press Enter twice for a new paragraph)",
            ne: "उपरोक्त सम्बन्धमा... (नयाँ अनुच्छेदको लागि Enter दुईपटक थिच्नुहोस्)",
          },
          sampleValue:
            "उपरोक्त सम्बन्धमा म निवेदक {{applicant_address}} निवासी {{applicant_name}} लाई देहायको विषयमा आवश्यक सहयोग / सिफारिसको खाँचो परेको हुनाले यो निवेदन पेश गरेको छु ।\n\nअतः नियमानुसार आवश्यक कारबाही / सहयोग गरिदिनुहुन श्रीमान् समक्ष सादर अनुरोध गर्दछु ।",
          required: true,
        },
        {
          name: "closing_label",
          label: { en: "Closing Label", ne: "अन्त्यको सम्बोधन" },
          section: "applicant",
          type: "text",
          defaultValue: "भवदीय,",
          sampleValue: "भवदीय,",
          required: true,
        },
        {
          name: "applicant_name",
          label: { en: "Applicant Full Name", ne: "निवेदकको पूरा नाम" },
          section: "applicant",
          type: "text",
          sampleValue: "निवेदकको नाम (उदाहरण)",
          required: true,
        },
        {
          name: "applicant_address",
          label: { en: "Address", ne: "ठेगाना" },
          section: "applicant",
          type: "text",
          sampleValue: "ठेगाना (उदाहरण)",
          required: true,
        },
        {
          name: "id_or_ref_no",
          label: { en: "Citizenship / ID / Account No.", ne: "नागरिकता / परिचयपत्र / खाता नं." },
          section: "applicant",
          type: "text",
          sampleValue: "००-००-००-०००००",
        },
        {
          name: "phone",
          label: { en: "Contact Phone No.", ne: "सम्पर्क नं." },
          section: "applicant",
          type: "text",
          sampleValue: "९८XXXXXXXX",
        },
      ],
      nivedan: {
        dateField: "date_bs",
        recipientLines: [
          "{{recipient_title}}",
          "{{office_name}},",
          "{{office_address}} ।",
        ],
        subject: "{{subject}}",
        salutation: "{{salutation}}",
        closingLabel: "{{closing_label}}",
        applicantSignatureLines: [
          "निवेदक",
          "नाम: {{applicant_name}}",
          "ठेगाना: {{applicant_address}}",
          "नागरिकता / नं.: {{id_or_ref_no}}",
          "सम्पर्क नं.: {{phone}}",
        ],
      },
      bodyTemplate: "{{body_text}}",
    }),
    []
  );

  return (
    <div className="print-reset-layout mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-crimson-text"
        >
          <ArrowLeft className="h-4 w-4" />
          {locale === "ne" ? "सबै निवेदन टेम्प्लेटहरू" : "All templates"}
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-tint px-3 py-1 text-xs font-semibold text-navy-text">
          <Sparkles className="h-3.5 w-3.5" />
          {locale === "ne" ? "जुनसुकै नेपाली निवेदन लेख्नुहोस्" : "Universal Freeform Builder"}
        </span>
      </div>

      <header className="no-print mt-5 mb-6">
        <h1
          className={`${
            locale === "ne" ? "font-devanagari" : "font-sans"
          } text-2xl font-black leading-snug tracking-tight text-slate-900 dark:text-white sm:text-4xl`}
        >
          {tTitle(customProcedure, locale)}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-[15px]">
          {locale === "ne"
            ? customProcedure.summary.ne
            : customProcedure.summary.en}
        </p>
      </header>

      <NivedanBuilder procedure={customProcedure} />
    </div>
  );
}

function tTitle(proc: Procedure, locale: "en" | "ne") {
  return locale === "ne" ? proc.title.ne : proc.title.en;
}
