import type { Locale, ProcedureCategory } from "./types";

export const GITHUB_REPO_URL = "https://github.com/shadowmonarchftw-star/opennivedan";
export const GITHUB_EDIT_BASE = `${GITHUB_REPO_URL}/edit/main`;
export const GITHUB_CONTRIBUTING_URL = `${GITHUB_REPO_URL}/blob/main/CONTRIBUTING.md`;

export const CATEGORY_LABELS: Record<
  ProcedureCategory | "all",
  { en: string; ne: string }
> = {
  all: { en: "All", ne: "सबै" },
  ward: { en: "Wada / Ward", ne: "वडा कार्यालय" },
  land: { en: "Land / Malpot", ne: "जग्गा / मालपोत" },
  citizenship: { en: "Citizenship / DAO", ne: "नागरिकता / प्रशासन" },
  tax: { en: "Tax / PAN", ne: "कर / प्यान" },
  rent: { en: "Legal / Agreements", ne: "कानूनी / सम्झौता" },
  education: { en: "School / College", ne: "शिक्षा / विद्यालय" },
  employment: { en: "Job / Office", ne: "रोजगारी / कार्यालय" },
};

export const UI_COPY = {
  brandName: { en: "OpenNivedan", ne: "ओपन निवेदन" },
  brandTagline: {
    en: "Nepal Civic Guide & Nivedan Generator",
    ne: "नेपाल नागरिक सेवा तथा निवेदन जेनेरेटर",
  },
  navProcedures: { en: "Templates", ne: "निवेदनहरू" },
  navCustom: { en: "Custom Letter", ne: "खुला निवेदन" },
  navTools: { en: "Tools", ne: "उपकरण" },
  navContribute: { en: "Contribute", ne: "योगदान गर्नुहोस्" },
  switchToDark: { en: "Switch to dark mode", ne: "डार्क मोड खोल्नुहोस्" },
  switchToLight: { en: "Switch to light mode", ne: "लाइट मोड खोल्नुहोस्" },
  heroTitle: {
    en: "Every official Nepali form, letter, and agreement — print-ready.",
    ne: "नेपालका सबै निवेदन, फारम र सम्झौता — सरल र प्रिन्ट-रेडी।",
  },
  heroSubtitle: {
    en: "Step-by-step checklists, estimated fees, and instant formal Nepali Unicode applications for Ward, Malpot, Tax/PAN, Schools, Jobs, and Legal Deeds. 100% free, offline-ready, and private.",
    ne: "वडा, मालपोत, कर/प्यान, विद्यालय, जागिर र सम्झौताका लागि आवश्यक कागजात सूची र औपचारिक नेपाली युनिकोड निवेदन तुरुन्त तयार पार्नुहोस्। १००% निःशुल्क, अफलाइन र सुरक्षित।",
  },
  searchPlaceholder: {
    en: "Search any form (char killa, leave, job, rent, PAN)...",
    ne: "कुनै पनि निवेदन खोज्नुहोस् (चार किल्ला, बिदा, जागिर, बहाल, प्यान)...",
  },
  docsCount: { en: "docs", ne: "कागजात" },
  stepsCount: { en: "steps", ne: "चरण" },
  openProcedure: { en: "Open checklist & builder", ne: "सूची र निवेदन खोल्नुहोस्" },
  noResultsTitle: {
    en: "No procedures found in this category yet",
    ne: "यस श्रेणीमा हाल कुनै प्रक्रिया थपिएको छैन",
  },
  noResultsDesc: {
    en: "OpenNivedan is community-driven. Add a Tax/PAN or Ward procedure by opening a Pull Request with a single Markdown file.",
    ne: "ओपन निवेदन समुदायद्वारा सञ्चालित छ। एउटा Markdown फाइल थपेर GitHub मार्फत नयाँ प्रक्रिया योगदान गर्न सक्नुहुन्छ।",
  },
  contributeCta: { en: "Add via GitHub PR", ne: "GitHub मा योगदान गर्नुहोस्" },
  resetFilters: { en: "Show all procedures", ne: "सबै सेवा हेर्नुहोस्" },
  backToDirectory: { en: "All procedures", ne: "सबै सेवाहरू" },
  lastVerified: { en: "Last verified", ne: "पछिल्लो पटक रुजु" },
  unverified: { en: "Not yet verified", ne: "रुजु भएको छैन" },
  unverifiedNotice: {
    en: "The fees, documents and steps on this page have not been checked against an official source. Confirm them with the office before you go.",
    ne: "यस पृष्ठका दस्तुर, कागजात र प्रक्रिया आधिकारिक स्रोतसँग रुजु गरिएको छैन। जानुअघि सम्बन्धित कार्यालयमा बुझ्नुहोस्।",
  },
  editOnGitHub: { en: "Edit on GitHub", ne: "GitHub मा सम्पादन गर्नुहोस्" },
  metaOffice: { en: "Office to Visit", ne: "जाने कार्यालय" },
  metaTime: { en: "Estimated Time", ne: "अनुमानित समय" },
  metaFee: { en: "Official Fee", ne: "सरकारी दस्तुर" },
  metaDocs: { en: "Documents", ne: "कागजातहरू" },
  tabChecklist: { en: "Checklist & Process", ne: "कागजात र कार्यविधि" },
  tabBuilder: { en: "Nivedan Builder & A4 Preview", ne: "निवेदन जेनेरेटर र A4 प्रिभ्यू" },
  checklistTitle: { en: "Document Checklist", ne: "आवश्यक कागजात सूची" },
  checklistProgress: { en: "completed", ne: "तयार" },
  checklistReset: { en: "Reset", ne: "रिसेट" },
  required: { en: "Required", ne: "अनिवार्य" },
  optional: { en: "Optional", ne: "ऐच्छिक" },
  stepsTitle: { en: "Step-by-Step Office Process", ne: "कार्यालय प्रक्रिया (चरणबद्ध)" },
  notesTitle: { en: "Important Tips & Legal Note", ne: "महत्वपूर्ण जानकारी" },
  nextToBuilder: {
    en: "Proceed to Nivedan Builder",
    ne: "निवेदन तयार पार्न अगाडि बढ्नुहोस्",
  },
  fillSample: { en: "Preview Example", ne: "उदाहरण भर्नुहोस्" },
  clearForm: { en: "Clear", ne: "खाली गर्नुहोस्" },
  nepaliDigits: { en: "Nepali digits (०-९)", ne: "नेपाली अंक (०-९)" },
  romanTyping: { en: "Roman → नेपाली (Offline)", ne: "रोमन → नेपाली (अफलाइन)" },
  convertNow: { en: "ने", ne: "ने" },
  photoBoxLabel: { en: "Photo box (फोटो)", ne: "फोटो कोठा" },
  thumbprintLabel: { en: "Thumbprint (औंठाछाप)", ne: "औंठाको छाप" },
  saveProfile: { en: "Save my details", ne: "मेरो विवरण सेभ" },
  autofillProfile: { en: "Autofill saved", ne: "मेरो विवरण भर्नुहोस्" },
  profileSaved: { en: "Saved locally for all forms", ne: "सबै फारमका लागि सुरक्षित भयो" },
  requiredFilled: { en: "required fields filled", ne: "अनिवार्य विवरण भरिए" },
  clickMissingTip: {
    en: "Click any highlighted field on the paper to jump directly to its input.",
    ne: "कागजमा रातो चिन्ह लागेको विवरणमा क्लिक गरी सिधै फारममा जानुहोस्।",
  },
  todayBS: { en: "Today BS", ne: "आजको मिति" },
  addRow: { en: "Add member", ne: "सदस्य थप्नुहोस्" },
  removeRow: { en: "Remove", ne: "हटाउनुहोस्" },
  btnPrint: { en: "Print / Save PDF", ne: "प्रिन्ट / PDF" },
  printBlank: { en: "Print Blank", ne: "खाली फारम प्रिन्ट" },
  qrToPhone: { en: "QR to Phone", ne: "QR कोड" },
  qrTitle: { en: "Scan to open draft on phone", ne: "फोनमा खोल्न स्क्यान गर्नुहोस्" },
  qrHelp: {
    en: "No server used — your filled draft is encoded directly inside this QR code.",
    ne: "कुनै सर्भर प्रयोग हुँदैन — तपाईंको विवरण सिधै यही QR भित्र सुरक्षित छ।",
  },
  offlineReady: {
    en: "Offline Mode — OpenNivedan works without internet.",
    ne: "अफलाइन मोड — इन्टरनेट बिना पनि ओपन निवेदन चलिरहेको छ।",
  },
  btnCopy: { en: "Copy Unicode", ne: "कपी गर्नुहोस्" },
  btnCopied: { en: "Copied!", ne: "कपी भयो!" },
  btnDocx: { en: "Download .docx", ne: ".docx डाउनलोड" },
  btnTxt: { en: "Download .txt", ne: ".txt डाउनलोड" },
  shareLink: { en: "Share Link", ne: "लिंक सेयर" },
  shareWhatsApp: { en: "WhatsApp", ne: "ह्वाट्सएप" },
  shareCopied: { en: "Link copied!", ne: "लिंक कपी भयो!" },
  sharedBanner: {
    en: "Loaded from shared draft link — review all details before printing.",
    ne: "सेयर गरिएको लिंकबाट विवरण खोलियो — प्रिन्ट गर्नुअघि रुजु गर्नुहोस्।",
  },
  backupBanner: {
    en: "You already had a draft of this form. It was set aside when you opened a shared link.",
    ne: "यो फारमको तपाईंको आफ्नै ड्राफ्ट पहिलेदेखि थियो। सेयर लिंक खोल्दा त्यसलाई छुट्टै सुरक्षित राखिएको छ।",
  },
  backupRestore: { en: "Restore my draft", ne: "मेरो ड्राफ्ट फर्काउनुहोस्" },
  backupDelete: { en: "Delete it", ne: "मेटाउनुहोस्" },
  sharePrivacy: {
    en: "WhatsApp, Share Link and QR contain everything you typed, unencrypted. Anyone with the link can read it.",
    ne: "ह्वाट्सएप, लिंक र QR मा तपाईंले भरेको सबै विवरण इन्क्रिप्ट नगरी राखिएको हुन्छ। लिंक पाउने जोसुकैले पढ्न सक्छ।",
  },
  aiToggleTitle: {
    en: "Optional AI Roman-to-Formal Nepali Helper",
    ne: "ऐच्छिक AI नेपाली अनुवादक (BYOK)",
  },
  aiPrivacy: {
    en: "Using this helper sends the text you type here to Google. “Formalize Body” also sends the details filled in the form, including names and citizenship numbers. Your API key is saved only in this browser. The rest of the app works without it.",
    ne: "यो सहायक प्रयोग गर्दा तपाईंले यहाँ लेखेको विवरण Google मा पठाइन्छ। “औपचारिक भाषा बनाउनुहोस्” थिच्दा फारममा भरिएको नाम, नागरिकता नम्बर लगायतका विवरण पनि पठाइन्छ। API Key यही ब्राउजरमा मात्र सुरक्षित रहन्छ। यो बिना पनि एपका अन्य सुविधा चल्छन्।",
  },
  aiKeyPlaceholder: {
    en: "Paste your Gemini API key (AIza...)",
    ne: "तपाईंको Gemini API Key राख्नुहोस् (AIza...)",
  },
  aiSaveKey: { en: "Save Key", ne: "सेभ" },
  aiClearKey: { en: "Clear Key", ne: "हटाउनुहोस्" },
  aiPromptPlaceholder: {
    en: "Type casual Romanized Nepali or English...",
    ne: "रोमन नेपाली वा अंग्रेजीमा छोटकरी विवरण लेख्नुहोस्...",
  },
  aiAutoFill: { en: "Auto-Fill Fields", ne: "फारम भर्नुहोस्" },
  aiFormalize: { en: "Formalize Body", ne: "औपचारिक भाषा बनाउनुहोस्" },
  aiCustomActive: {
    en: "Using AI-customized formal body text",
    ne: "AI द्वारा तयार गरिएको औपचारिक व्यहोरा प्रयोग भइरहेको छ",
  },
  aiRestoreTemplate: {
    en: "Restore Official Template",
    ne: "मूल आधिकारिक ढाँचा फर्काउनुहोस्",
  },
  footerMission: {
    en: "OpenNivedan is an open-source civic toolkit helping Nepali citizens prepare accurate government paperwork with zero cost and zero tracking.",
    ne: "ओपन निवेदन नेपाली नागरिकहरूका लागि निःशुल्क र गोपनीयता-मैत्री ओपन-सोर्स नागरिक सेवा प्लेटफर्म हो।",
  },
  footerDisclaimer: {
    en: "Fees and local Ward rules vary across municipalities. Always confirm with your concerned office before submission.",
    ne: "स्थानीय तह अनुसार दस्तुर र नियम फरक हुन सक्छन्। आवेदन अघि सम्बन्धित कार्यालयमा रुजु गर्नुहोस्।",
  },
  sectionLabels: {
    office: { en: "Office & Date", ne: "कार्यालय र मिति" },
    applicant: { en: "Applicant Details", ne: "निवेदकको विवरण" },
    details: { en: "Application Details", ne: "निवेदन विवरण" },
    parties: { en: "Agreement Parties", ne: "सम्झौता पक्षहरू" },
    terms: { en: "Rental Terms", ne: "बहाल सर्तहरू" },
  },
} as const;

export function t(
  text: { en: string; ne: string },
  locale: Locale
): string {
  return locale === "ne" ? text.ne : text.en;
}
