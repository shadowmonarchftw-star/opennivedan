---
slug: aaya-srot-pramanit
category: ward
layout: nivedan
title:
  en: Annual Income Source Verification
  ne: वार्षिक आयस्रोत प्रमाणित सिफारिस
summary:
  en: Ward Office certificate verifying annual family income (salary, rent, agriculture, business, pension) — essential for student visas, tourist visas, and financial sponsorship.
  ne: वैदेशिक अध्ययन, भिसा आवेदन वा आर्थिक प्रायोजनका लागि परिवारको वार्षिक आयस्रोत (तलब, घरभाडा, व्यापार, कृषि, पेन्सन) प्रमाणित गर्ने वडा सिफारिस।
office:
  en: Concerned Ward Office (Permanent Residence)
  ne: सम्बन्धित वडा कार्यालय (स्थायी ठेगाना)
estimatedTime:
  en: 1–2 working days
  ne: १–२ कार्य दिन
officialFee:
  en: NPR 500–2,000 (varies by municipality)
  ne: रु. ५००–२,००० (स्थानीय तह अनुसार)
lastVerified: ""
aiExample:
  en: "student visa ko lagi warshik aaya srot pramanit wada sifaris chahiyo"
  ne: "visa ko lagi aaya srot pramanit nivedan"
documents:
  - id: citizenship-copy
    required: true
    title:
      en: Citizenship Copies of Applicant & Sponsor
      ne: निवेदक तथा प्रायोजक (Sponsor) को नागरिकता प्रतिलिपि
    note:
      en: Carry originals for verification at the ward desk.
      ne: रुजुका लागि सक्कल नागरिकता साथमा लैजानुहोस्।
  - id: naata-pramanit
    required: false
    title:
      en: Relationship Verification Certificate (if sponsored by parent/spouse)
      ne: नाता प्रमाणित प्रमाणपत्र (अभिभावकको आय देखाउँदा)
    note:
      en: Required for embassies and universities.
      ne: दूतावास र विश्वविद्यालयका लागि आवश्यक।
  - id: income-proof
    required: true
    title:
      en: Proof of Income (Salary Letter / Rent Agreement / Business Reg. / Pension)
      ne: आयस्रोतको प्रमाण (तलब पत्र / बहाल सम्झौता / फर्म दर्ता / पेन्सन)
    note:
      en: Attach evidence matching every income source listed in the table.
      ne: उल्लेखित सबै आयस्रोतको प्रमाण संलग्न गर्नुहोस्।
  - id: tax-clearance
    required: true
    title:
      en: Tax Clearance Certificate / Current Ward Tax Receipt
      ne: कर चुक्ता प्रमाणपत्र / चालु आवको कर रसिद
    note:
      en: Many wards and embassies require IRD Tax Clearance alongside ward income verification.
      ne: आन्तरिक राजस्वको कर चुक्ता वा वडा कर रसिद।
  - id: application-letter
    required: true
    title:
      en: Formal Signed Application (Nivedan)
      ne: रितपूर्वक भरिएको निवेदन पत्र
    note:
      en: Print directly using the Builder tab on this page.
      ne: यसै पृष्ठको निवेदन ट्याबबाट प्रिन्ट गर्नुहोस्।
steps:
  - title:
      en: Gather proof for every income source & tax receipts
      ne: आयस्रोतका प्रमाण र कर रसिद संकलन
    detail:
      en: Collect salary statements, rent agreements, business audit reports, pension cards, or agriculture records matching the last 3 fiscal years if applying for a student visa.
      ne: तलब, बहाल, व्यवसाय, पेन्सन वा कृषि आम्दानीका प्रमाण र कर रसिद तयार पार्नुहोस्।
  - title:
      en: Submit Nivedan at the Ward Office
      ne: वडा कार्यालयमा निवेदन दर्ता
    detail:
      en: Mention whether you also need an English-language certificate for an embassy/university.
      ne: अंग्रेजी ढाँचाको सिफारिस चाहिने भए दर्ताकै समयमा उल्लेख गर्नुहोस्।
  - title:
      en: Verification, fee payment & collection
      ne: रुजु, दस्तुर भुक्तानी र प्रमाणपत्र प्राप्ति
    detail:
      en: Ward officials verify income documents and issue the stamped Annual Income Verification Certificate.
      ne: कागजात रुजु भएपछि दस्तुर तिरेर प्रमाणित पत्र बुझ्नुहोस्।
notes:
  - en: Embassies strictly verify bank statements and tax clearance alongside the Ward Income Verification letter — ensure figures match across all documents.
    ne: दूतावासले बैंक स्टेटमेन्ट, कर चुक्ता र आयस्रोत प्रमाणितको रकम मिलान गर्छ; सबै कागजातमा एउटै रकम राख्नुहोस्।
fields:
  - name: date_bs
    label:
      en: Date (B.S.)
      ne: मिति (वि.सं.)
    section: office
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: municipality
    label:
      en: Municipality / Rural Municipality
      ne: नगरपालिका / गाउँपालिका
    section: office
    type: text
    sampleValue: "ललितपुर महानगरपालिका"
    required: true
  - name: ward_no
    label:
      en: Ward No.
      ne: वडा नं.
    section: office
    type: text
    sampleValue: "५"
    required: true
  - name: district
    label:
      en: District
      ne: जिल्ला
    section: office
    type: text
    sampleValue: "ललितपुर"
    required: true
  - name: applicant_name
    label:
      en: Applicant / Student Name
      ne: निवेदकको पूरा नाम
    section: applicant
    type: text
    sampleValue: "निवेदकको नाम (उदाहरण)"
    required: true
  - name: sponsor_name
    label:
      en: Income Earner / Sponsor Name
      ne: प्रायोजक / आय आर्जन गर्नेको नाम
    section: applicant
    type: text
    sampleValue: "अभिभावकको नाम (उदाहरण)"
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
      en: Permanent Address
      ne: स्थायी ठेगाना
    section: applicant
    type: text
    sampleValue: "ललितपुर महानगरपालिका वडा नं. ५"
    required: true
  - name: phone
    label:
      en: Contact Phone No.
      ne: सम्पर्क नं.
    section: applicant
    type: text
    sampleValue: "९८XXXXXXXX"
  - name: fiscal_year
    label:
      en: Fiscal Year(s) Covered
      ne: आर्थिक वर्ष
    section: details
    type: text
    sampleValue: "२०८२/०८३"
    required: true
  - name: income_source_details
    label:
      en: Income Sources Summary
      ne: आयस्रोतको विवरण
    section: details
    type: text
    sampleValue: "रोजगारी / व्यापार / घरबहाल / कृषि"
    required: true
  - name: annual_income_npr
    label:
      en: Total Annual Income (NPR)
      ne: कुल वार्षिक आय (रु.)
    section: details
    type: text
    sampleValue: "१२,००,०००/-"
    required: true
  - name: purpose
    label:
      en: Purpose
      ne: प्रयोजन
    section: details
    type: select
    defaultValue: "वैदेशिक अध्ययन / भिसा प्रयोजन"
    sampleValue: "वैदेशिक अध्ययन / भिसा प्रयोजन"
    required: true
    options:
      - value: "वैदेशिक अध्ययन / भिसा प्रयोजन"
        label:
          en: Foreign Study / Visa Application
          ne: वैदेशिक अध्ययन / भिसा प्रयोजन
      - value: "पर्यटक भिसा प्रयोजन"
        label:
          en: Tourist / Visit Visa
          ne: पर्यटक भिसा प्रयोजन
      - value: "बैंक कर्जा / छात्रवृत्ति प्रयोजन"
        label:
          en: Bank Loan / Scholarship
          ne: बैंक कर्जा / छात्रवृत्ति प्रयोजन
nivedan:
  dateField: date_bs
  recipientLines:
    - "श्रीमान् वडा अध्यक्षज्यू,"
    - "{{municipality}} वडा नं. {{ward_no}} को कार्यालय,"
    - "{{district}} ।"
  subject: "वार्षिक आयस्रोत प्रमाणित सिफारिस पाउँ ।"
  salutation: "महोदय,"
  closingLabel: "भवदीय,"
  applicantSignatureLines:
    - "निवेदक"
    - "नाम: {{applicant_name}}"
    - "ठेगाना: {{applicant_address}}"
    - "नागरिकता नं.: {{citizenship_no}}"
    - "सम्पर्क नं.: {{phone}}"
  tapasilTitle: "तपसिल (वार्षिक आयस्रोत विवरण)"
  tapasilType: key-value
  tapasilRows:
    - label: "निवेदक / प्रायोजक"
      value: "{{applicant_name}} / {{sponsor_name}}"
    - label: "आर्थिक वर्ष"
      value: "{{fiscal_year}}"
    - label: "आयको मुख्य स्रोत"
      value: "{{income_source_details}}"
    - label: "कुल वार्षिक आय (रु.)"
      value: "रु. {{annual_income_npr}}"
    - label: "प्रयोजन"
      value: "{{purpose}}"
  attachments:
    - "निवेदक र प्रायोजकको नेपाली नागरिकता प्रमाणपत्रको प्रतिलिपि"
    - "नाता प्रमाणित प्रमाणपत्रको प्रतिलिपि (लागू भएमा)"
    - "आयस्रोतका प्रमाण कागजात तथा कर चुक्ता / रसिद"
---
उपरोक्त सम्बन्धमा म निवेदक {{applicant_address}} निवासी {{applicant_name}} (नागरिकता नं. {{citizenship_no}}) लाई {{purpose}} का लागि प्रायोजक {{sponsor_name}} को आर्थिक वर्ष {{fiscal_year}} को वार्षिक आयस्रोत प्रमाणित सिफारिस आवश्यक परेको हुनाले आवश्यक प्रमाण कागजातहरू यसै निवेदन साथ संलग्न राखी पेश गरेको छु ।

अतः नियमानुसार आवश्यक जाँचबुझ गरी तपसिल बमोजिमको वार्षिक आयस्रोत प्रमाणित गरिदिनुहुन श्रीमान् समक्ष सादर अनुरोध गर्दछु ।
