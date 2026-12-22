---
slug: character-transfer-certificate
category: education
layout: nivedan
title:
  en: Character & Transfer Certificate Application
  ne: चारित्रिक तथा स्थानान्तरण प्रमाणपत्र निवेदन
summary:
  en: Formal Nepali application for students requesting a Character Certificate (Charitrik Pramanpatra), Transfer Certificate (TC), or Provisional/Transcript release from a school or college.
  ne: विद्यालय वा कलेजबाट चारित्रिक प्रमाणपत्र, स्थानान्तरण प्रमाणपत्र (TC) वा अन्य शैक्षिक प्रमाणपत्र लिन पेश गरिने औपचारिक निवेदन।
office:
  en: Concerned School / College / Campus Administration
  ne: सम्बन्धित विद्यालय / कलेज / क्याम्पस प्रशासन
estimatedTime:
  en: 1–3 working days
  ne: १–३ कार्य दिन
officialFee:
  en: Varies by institution (usually NPR 200–1,000)
  ne: संस्था अनुसार फरक (सामान्यतया रु. २००–१,०००)
lastVerified: ""
aiExample:
  en: "college bata character ra transfer certificate nikalna nivedan"
  ne: "character ra transfer certificate ko lagi nivedan"
documents:
  - id: marksheet
    required: true
    title:
      en: Copy of Final Grade Sheet / Marksheet / Transcript
      ne: अन्तिम लब्धाङ्कपत्र (Marksheet / Transcript) को प्रतिलिपि
    note:
      en: Attach SEE / +2 / Bachelor final result copy.
      ne: SEE / +2 / स्नातकको अन्तिम नतिजा प्रतिलिपि।
  - id: clearance-slip
    required: true
    title:
      en: Fee & Library Clearance Slip (if required)
      ne: शुल्क र पुस्तकालय क्लियरेन्स रसिद
    note:
      en: Ensure no pending tuition fees or borrowed library books remain.
      ne: बाँकी शुल्क वा पुस्तकालयको किताब बुझाएको प्रमाण।
  - id: photo
    required: true
    title:
      en: 2 Passport-size Photographs
      ne: पासपोर्ट साइजको फोटो (२ प्रति)
    note:
      en: Affixed on the Character Certificate.
      ne: चारित्रिक प्रमाणपत्रमा टाँस्नको लागि।
  - id: application-letter
    required: true
    title:
      en: Formal Signed Application
      ne: हस्ताक्षरित निवेदन पत्र
    note:
      en: Generate and print directly from this page.
      ne: यसै पृष्ठबाट प्रिन्ट गर्नुहोस्।
steps:
  - title:
      en: Clear library books & account dues
      ne: पुस्तकालय र लेखा क्लियरेन्स गर्ने
    detail:
      en: Confirm there are no outstanding lab, library, or tuition dues before submitting the request.
      ne: शुल्क र पुस्तकालयमा कुनै बाँकी नरहेको यकिन गर्नुहोस्।
  - title:
      en: Submit signed Nivedan, marksheet copy & photos
      ne: निवेदन, लब्धाङ्कपत्र र फोटो प्रशासनमा पेश
    detail:
      en: Double-check your English name, DOB, and Symbol/Registration number so the certificate matches your marksheet.
      ne: अंग्रेजी नाम, जन्म मिति र सिम्बोल नं. लब्धाङ्कपत्रसँग ठ्याक्कै मिलेको रुजु गर्नुहोस्।
  - title:
      en: Pay certificate fee & collect stamped certificate
      ne: दस्तुर बुझाई प्रमाणपत्र बुझ्ने
    detail:
      en: Collect the signed and stamped Character / Transfer Certificate from the administration desk.
      ne: प्रशासन शाखाबाट छाप र हस्ताक्षर लागेको प्रमाणपत्र बुझ्नुहोस्।
notes:
  - en: Keep scanned PDF copies of your Character Certificate and Transcripts safely backed up for future scholarships or visas.
    ne: भविष्यको छात्रवृत्ति वा भिसा प्रयोजनका लागि प्रमाणपत्रको स्क्यान प्रति सुरक्षित राख्नुहोस्।
fields:
  - name: date_bs
    label:
      en: Date (B.S.)
      ne: मिति (वि.सं.)
    section: office
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: institution_name
    label:
      en: School / College / Campus Name
      ne: विद्यालय / कलेज / क्याम्पसको नाम
    section: office
    type: text
    sampleValue: "विद्यालय / कलेजको नाम (उदाहरण)"
    required: true
  - name: institution_address
    label:
      en: Location / District
      ne: ठेगाना
    section: office
    type: text
    sampleValue: "ललितपुर"
    required: true
  - name: applicant_name
    label:
      en: Student Full Name
      ne: विद्यार्थीको पूरा नाम
    section: applicant
    type: text
    sampleValue: "विद्यार्थीको नाम (उदाहरण)"
    required: true
  - name: father_name
    label:
      en: Father's Name
      ne: बाबुको नाम
    section: applicant
    type: text
    sampleValue: "बाबुको नाम (उदाहरण)"
    required: true
  - name: dob_bs
    label:
      en: Date of Birth (B.S.)
      ne: जन्म मिति (वि.सं.)
    section: applicant
    type: date_bs
    sampleValue: "२०५०/०१/०१"
    required: true
  - name: level_faculty
    label:
      en: Class / Level / Faculty
      ne: कक्षा / तह / संकाय
    section: details
    type: text
    sampleValue: "कक्षा १२ / स्नातक (उदाहरण)"
    required: true
  - name: passed_year
    label:
      en: Passed Year (B.S.)
      ne: उत्तीर्ण वर्ष (वि.सं.)
    section: details
    type: text
    sampleValue: "२०८२"
    required: true
  - name: symbol_reg_no
    label:
      en: Symbol / Registration No.
      ne: सिम्बोल / रजिस्ट्रेसन नं.
    section: details
    type: text
    sampleValue: "००००००००"
    required: true
  - name: cert_type
    label:
      en: Certificate Requested
      ne: माग गरिएको प्रमाणपत्र
    section: details
    type: select
    defaultValue: "चारित्रिक तथा स्थानान्तरण प्रमाणपत्र (Character & Transfer)"
    sampleValue: "चारित्रिक तथा स्थानान्तरण प्रमाणपत्र (Character & Transfer)"
    required: true
    options:
      - value: "चारित्रिक तथा स्थानान्तरण प्रमाणपत्र (Character & Transfer)"
        label:
          en: Character & Transfer Certificate
          ne: चारित्रिक तथा स्थानान्तरण प्रमाणपत्र
      - value: "चारित्रिक प्रमाणपत्र (Character Certificate)"
        label:
          en: Character Certificate Only
          ne: चारित्रिक प्रमाणपत्र मात्र
      - value: "स्थानान्तरण प्रमाणपत्र (Transfer Certificate)"
        label:
          en: Transfer Certificate Only
          ne: स्थानान्तरण प्रमाणपत्र मात्र
  - name: phone
    label:
      en: Contact Phone No.
      ne: सम्पर्क नं.
    section: applicant
    type: text
    sampleValue: "९८XXXXXXXX"
nivedan:
  dateField: date_bs
  recipientLines:
    - "श्रीमान् प्रधानाध्यापकज्यू / क्याम्पस प्रमुखज्यू,"
    - "{{institution_name}},"
    - "{{institution_address}} ।"
  subject: "{{cert_type}} उपलब्ध गराइपाउँ ।"
  salutation: "महोदय,"
  closingLabel: "भवदीय,"
  applicantSignatureLines:
    - "निवेदक (विद्यार्थी)"
    - "नाम: {{applicant_name}}"
    - "सिम्बोल नं.: {{symbol_reg_no}}"
    - "सम्पर्क नं.: {{phone}}"
  tapasilTitle: "तपसिल (शैक्षिक विवरण)"
  tapasilType: key-value
  tapasilRows:
    - label: "विद्यार्थीको पूरा नाम"
      value: "{{applicant_name}} (बाबु: {{father_name}})"
    - label: "जन्म मिति (वि.सं.)"
      value: "{{dob_bs}}"
    - label: "तह / संकाय"
      value: "{{level_faculty}}"
    - label: "उत्तीर्ण वर्ष / सिम्बोल नं."
      value: "वि.सं. {{passed_year}} / सिम्बोल नं. {{symbol_reg_no}}"
    - label: "माग गरिएको प्रमाणपत्र"
      value: "{{cert_type}}"
  attachments:
    - "अन्तिम लब्धाङ्कपत्र (Marksheet / Transcript) को प्रतिलिपि"
    - "हालसालै खिचेको पासपोर्ट साइजको फोटो (२ प्रति)"
    - "शुल्क तथा पुस्तकालय क्लियरेन्स रसिद (लागू भएमा)"
---
उपरोक्त सम्बन्धमा म यस {{institution_name}} बाट संवत् {{passed_year}} सालमा {{level_faculty}} (सिम्बोल/रजिस्ट्रेसन नं. {{symbol_reg_no}}) सफलतापूर्वक उत्तीर्ण गरेको विद्यार्थी {{applicant_name}} हुँ । थप अध्ययन तथा आधिकारिक प्रयोजनका लागि मलाई {{cert_type}} आवश्यक परेको हुनाले आवश्यक कागजात तथा फोटोहरू संलग्न राखी पेश गरेको छु ।

अतः नियमानुसार लाग्ने शुल्क बुझी तपसिल बमोजिमको मेरो {{cert_type}} उपलब्ध गराइदिनुहुन श्रीमान् समक्ष सादर अनुरोध गर्दछु ।
