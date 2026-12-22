# Contributing to OpenNivedan

Thank you for helping make Nepali civic procedures clearer and more accessible for everyone!

OpenNivedan stores **all** procedures, checklists, and *Nivedan* letter templates as individual Markdown files inside [`content/procedures/`](./content/procedures/). You do **not** need to write React or TypeScript code to add a new government procedure or fix a fee/document rule.

---

## Quick Guide: Add or Update a Procedure via Pull Request

### 1. Fork & Create a File
Create a new file in `content/procedures/<slug>.md` (use lowercase letters and hyphens, e.g., `pan-registration.md` or `ghar-naksa-pass.md`).

To update an existing procedure, you can simply click **"Edit on GitHub"** on any procedure page.

### 2. Supported Categories & Layouts
- **`category`:** One of `ward`, `land`, `citizenship`, `tax`, or `rent`.
- **`layout`:**
  - `nivedan` — Official Nepali letter format (Top-right date, top-left addressee, centered underlined *Bishaya*, formal body, optional *Tapasil* table, bottom-right *Nivedak* signature block).
  - `agreement` — Bilateral legal agreement format (Centered title, numbered clauses, two-column First/Second Party signatures, Witnesses section).

### 3. Frontmatter Schema Reference

Every file starts with YAML frontmatter (`--- ... ---`), followed by the **formal Nepali Unicode body template** using `{{field_name}}` placeholders.

| Key | Description |
| --- | --- |
| `slug` | URL slug matching the filename without `.md`. |
| `category` | `ward`, `land`, `citizenship`, `tax`, or `rent`. |
| `layout` | `nivedan` or `agreement`. |
| `title.en` / `title.ne` | Bilingual title shown in directory and header. |
| `summary.en` / `summary.ne` | Concise 1–2 sentence description. |
| `office.en` / `office.ne` | Which government office citizens visit. |
| `estimatedTime.en` / `.ne` | Realistic processing timeframe. |
| `officialFee.en` / `.ne` | Official government fee range (note if local bylaws vary). |
| `lastVerified` | Leave as `""` (shown as "Not yet verified") until a person has checked the fees, documents and steps with the office or an official source. Then set the `YYYY-MM-DD` date of that check. |
| `documents[]` | Interactive checklist items (`id`, `required`, `title`, optional `note`). |
| `steps[]` | Sequential office workflow (`title`, `detail`). |
| `notes[]` | Important tips or legal disclaimers (`en`, `ne`). |
| `fields[]` | Dynamic form schema (`name`, `label`, `section`, `type`: `text` \| `textarea` \| `select` \| `date_bs` \| `repeater`, `sampleValue`, optional `placeholder`, `defaultValue`, `options`, `columns`). |
| `nivedan` | Document layout headers, *Bishaya*, *Tapasil* rows/repeater binding, attachments, and signature lines. |

---

## Copy-Paste Starter Template

```markdown
---
slug: personal-pan-registration
category: tax
layout: nivedan
title:
  en: Personal PAN Registration Guide
  ne: व्यक्तिगत स्थायी लेखा नम्बर (PAN) दर्ता
summary:
  en: Checklist and application template for obtaining a Personal PAN card via Inland Revenue Office or Nagarik App.
  ne: आन्तरिक राजस्व कार्यालय वा नागरिक एपबाट व्यक्तिगत प्यान कार्ड निकाल्न आवश्यक कागजात र निवेदन ढाँचा।
office:
  en: Inland Revenue Office (IRO) / Taxpayer Service Office
  ne: आन्तरिक राजस्व कार्यालय / करदाता सेवा कार्यालय
estimatedTime:
  en: Same day (online via IRD / Nagarik App)
  ne: सोही दिन
officialFee:
  en: Free (Government charges no fee for PAN)
  ne: निःशुल्क
lastVerified: ""
documents:
  - id: citizenship-copy
    required: true
    title:
      en: Original & Photocopy of Nepali Citizenship Certificate
      ne: नेपाली नागरिकता प्रमाणपत्रको सक्कल र प्रतिलिपि
    note:
      en: Carry original for verification at the counter.
      ne: रुजु गर्न सक्कल साथमा लैजानुहोस्।
steps:
  - title:
      en: Submit online form on IRD Taxpayer Portal
      ne: अनलाइन फारम भर्ने
    detail:
      en: Fill the Personal PAN registration form on taxpayerportal.ird.gov.np and save the submission number.
      ne: आन्तरिक राजस्व विभागको पोर्टलबाट अनलाइन आवेदन दिई सब्मिसन नम्बर सुरक्षित राख्नुहोस्।
notes:
  - en: Individual PAN registration is completely free of cost.
    ne: व्यक्तिगत प्यान दर्ता पूर्णतः निःशुल्क हुन्छ।
fields:
  - name: date_bs
    label:
      en: Date (B.S.)
      ne: मिति (वि.सं.)
    section: office
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: office_location
    label:
      en: Tax Office Location
      ne: कार्यालय स्थान
    section: office
    type: text
    sampleValue: "ललितपुर"
    required: true
  - name: applicant_name
    label:
      en: Applicant Full Name
      ne: निवेदकको पूरा नाम
    section: applicant
    type: text
    sampleValue: "निवेदकको नाम (उदाहरण)"
    required: true
  - name: citizenship_no
    label:
      en: Citizenship No.
      ne: नागरिकता नं.
    section: applicant
    type: text
    sampleValue: "००-००-००-०००००"
    required: true
  - name: applicant_address
    label:
      en: Address
      ne: ठेगाना
    section: applicant
    type: text
    sampleValue: "ललितपुर महानगरपालिका-३, झम्सिखेल"
    required: true
  - name: phone
    label:
      en: Phone No.
      ne: सम्पर्क नं.
    section: applicant
    type: text
    sampleValue: "९८XXXXXXXX"
nivedan:
  dateField: date_bs
  recipientLines:
    - "श्रीमान् कर अधिकृतज्यू,"
    - "आन्तरिक राजस्व कार्यालय / करदाता सेवा कार्यालय,"
    - "{{office_location}} ।"
  subject: "व्यक्तिगत स्थायी लेखा नम्बर (PAN) दर्ता गरी पाउँ ।"
  salutation: "महोदय,"
  closingLabel: "भवदीय,"
  applicantSignatureLines:
    - "निवेदक"
    - "नाम: {{applicant_name}}"
    - "ठेगाना: {{applicant_address}}"
    - "नागरिकता नं.: {{citizenship_no}}"
    - "सम्पर्क नं.: {{phone}}"
---
उपरोक्त सम्बन्धमा म निवेदक {{applicant_address}} निवासी {{applicant_name}} (नागरिकता नं. {{citizenship_no}}) लाई व्यक्तिगत आयकर प्रयोजनका लागि व्यक्तिगत स्थायी लेखा नम्बर (PAN) आवश्यक परेको हुनाले आवश्यक कागजातहरू संलग्न राखी दर्ता गरिदिनुहुन श्रीमान् समक्ष सादर अनुरोध गर्दछु ।
```

---

## Nepali Drafting & Quality Guidelines

1. **Authentic Administrative Tone:** Use traditional formal Nepali phrasing such as *"उपरोक्त सम्बन्धमा..."*, *"तपसिल बमोजिम..."*, *"सादर अनुरोध गर्दछु ।"*, and *"भवदीय,"*.
2. **Use Purna Biram (`।`):** End formal Nepali sentences with `।` rather than English periods `.`.
3. **Include Realistic `sampleValue` Data:** Use fictional, realistic Nepali names and document numbers so citizens can preview the printed layout with one click on **"Fill Sample"**.
4. **Verify Locally Before Opening a PR:**
   ```bash
   npm install
   npm run lint
   npm run build
   ```
   Check that `out/procedure/<your-slug>/index.html` builds without errors and inspect the print preview (`Ctrl+P` / `Cmd+P`) to confirm clean A4 pagination.

Thank you for contributing to Nepal's open civic infrastructure!
