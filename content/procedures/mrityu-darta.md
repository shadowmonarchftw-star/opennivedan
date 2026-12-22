---
slug: mrityu-darta
category: ward
layout: nivedan
serviceMode: anusuchi
title:
  en: Death Registration (Mrityu Darta)
  ne: मृत्यु दर्ता आवेदन
summary:
  en: Official Ward Office vital registration of a family member's death — free within 35 days and required for land inheritance (Namsari), insurance claims, and bank closure.
  ne: परिवारका सदस्यको निधनपश्चात् ३५ दिनभित्र वडा कार्यालयको पञ्जिकरण फाँटमा निःशुल्क गरिने आधिकारिक मृत्यु दर्ता (जग्गा नामसारी, बीमा र बैंक प्रयोजनका लागि अनिवार्य)।
office:
  en: Concerned Ward Office (Panjikaran Desk)
  ne: सम्बन्धित वडा कार्यालय (पञ्जिकरण फाँट)
estimatedTime:
  en: Same day
  ne: सोही दिन
officialFee:
  en: Free within 35 days (NPR 50–200 late fee after 35 days)
  ne: ३५ दिनभित्र निःशुल्क (म्याद नाघेमा रु. ५०–२०० जरिवाना)
officialPortal:
  label:
    en: DoNIDCR Civil Registration Portal
    ne: पञ्जिकरण विभाग अनलाइन पोर्टल
  url: "https://donidcr.gov.np/"
lastVerified: ""
aiExample:
  en: "wada bata mrityu darta pramanpatra nikalna nivedan lekhnu cha"
  ne: "wada bata mrityu darta pramanpatra nikalna nivedan"
documents:
  - id: deceased-citizenship
    required: true
    title:
      en: Original & Copy of Deceased's Citizenship Certificate
      ne: मृतकको सक्कल नागरिकता प्रमाणपत्र र प्रतिलिपि
    note:
      en: Ward registrar updates/verifies records from the original certificate.
      ne: अभिलेख रुजु गर्न सक्कल नागरिकता साथमा लैजानुहोस्।
  - id: hospital-slip
    required: false
    title:
      en: Hospital Death Certificate / Cremation Slip (if applicable)
      ne: अस्पतालको मृत्यु प्रमाणपत्र / अन्त्येष्टि रसिद (भएमा)
    note:
      en: For death at home, a brief ward/neighbor confirmation may be used.
      ne: घरमा निधन भएको हकमा वडा प्रतिनिधिको सनाखत हुन सक्छ।
  - id: informant-citizenship
    required: true
    title:
      en: Informant's (Suchak) Original & Copy Citizenship
      ne: सूचक (परिवारका सदस्य) को नागरिकता सक्कल र प्रतिलिपि
    note:
      en: Usually spouse, son, daughter, or senior household member.
      ne: पति/पत्नी, छोरा/छोरी वा घरमुली सूचक हुनुपर्दछ।
  - id: formal-nivedan
    required: true
    title:
      en: Signed Death Registration Application (Nivedan)
      ne: रितपूर्वक भरिएको मृत्यु दर्ता निवेदन
    note:
      en: Generate and print directly using the Builder tab.
      ne: यसै पृष्ठको निवेदन ट्याबबाट प्रिन्ट गर्नुहोस्।
steps:
  - title:
      en: Gather IDs and hospital/death confirmation proof
      ne: मृतक र सूचकको नागरिकता तथा प्रमाण संकलन
    detail:
      en: Collect the deceased's citizenship, informant's citizenship, and hospital slip or cremation receipt if available.
      ne: मृतकको नागरिकता, सूचकको नागरिकता र अस्पताल वा घाटको रसिद संकलन गर्नुहोस्।
  - title:
      en: Pre-register online (optional) or visit Ward Panjikaran desk
      ne: अनलाइन आवेदन वा सिधै वडाको पञ्जिकरण फाँट जाने
    detail:
      en: Apply on donidcr.gov.np for a token number or submit this printed Nivedan directly at the ward office.
      ne: अनलाइन टोकन लिन वा सिधै निवेदन सहित वडा कार्यालय जान सकिन्छ।
  - title:
      en: Review draft spellings & receive QR-verified certificate
      ne: हिज्जे रुजु गरी प्रमाणपत्र बुझ्ने
    detail:
      en: Check Nepali/English names, date of death (B.S. & A.D.), and cause before printing.
      ne: नाम, मृत्यु मिति र ठेगाना ठिक भए/नभएको रुजु गरी प्रमाणपत्र बुझ्नुहोस्।
notes:
  - en: Keep multiple certified copies of the Death Registration Certificate — you will need them for Jagga Namsari, bank accounts, and social security closure.
    ne: जग्गा नामसारी, बैंक खाता र बीमा दाबीका लागि मृत्यु दर्ताको केही प्रतिलिपि सुरक्षित राख्नुहोस्।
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
    sampleValue: "काठमाडौं महानगरपालिका"
    required: true
  - name: ward_no
    label:
      en: Ward No.
      ne: वडा नं.
    section: office
    type: text
    sampleValue: "१०"
    required: true
  - name: district
    label:
      en: District
      ne: जिल्ला
    section: office
    type: text
    sampleValue: "काठमाडौं"
    required: true
  - name: deceased_name
    label:
      en: Deceased Person's Full Name
      ne: मृतकको पूरा नाम
    section: details
    type: text
    sampleValue: "मृतकको नाम (उदाहरण)"
    required: true
  - name: deceased_citizenship
    label:
      en: Deceased's Citizenship No.
      ne: मृतकको नागरिकता नं.
    section: details
    type: text
    sampleValue: "००-००-००-०००००"
    required: true
  - name: death_date_bs
    label:
      en: Date of Death (B.S.)
      ne: निधन मिति (वि.सं.)
    section: details
    type: date_bs
    sampleValue: "२०८३/०९/०१"
    required: true
  - name: death_place
    label:
      en: Place of Death
      ne: निधन भएको स्थान
    section: details
    type: text
    sampleValue: "स्थायी निवास / अस्पताल (उदाहरण)"
    required: true
  - name: death_cause
    label:
      en: Cause of Death
      ne: मृत्युको कारण
    section: details
    type: text
    sampleValue: "प्राकृतिक / बिरामी कारण"
    required: true
  - name: informant_name
    label:
      en: Informant's Name (Suchak)
      ne: सूचकको पूरा नाम
    section: applicant
    type: text
    sampleValue: "सूचकको नाम (उदाहरण)"
    required: true
  - name: informant_relation
    label:
      en: Relation to Deceased
      ne: मृतकसँगको नाता
    section: applicant
    type: text
    sampleValue: "छोरा / छोरी / पत्नी"
    required: true
  - name: informant_citizenship
    label:
      en: Informant's Citizenship No.
      ne: सूचकको नागरिकता नं.
    section: applicant
    type: text
    sampleValue: "००-००-००-०००००"
    required: true
  - name: permanent_address
    label:
      en: Permanent Address
      ne: स्थायी ठेगाना
    section: applicant
    type: text
    sampleValue: "काठमाडौं महानगरपालिका वडा नं. १०"
    required: true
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
    - "श्रीमान् स्थानीय पञ्जिकाधिकारीज्यू (वडा अध्यक्षज्यू),"
    - "{{municipality}} वडा नं. {{ward_no}} को कार्यालय,"
    - "{{district}} ।"
  subject: "मृत्यु दर्ता गरी प्रमाणपत्र उपलब्ध गराइपाउँ ।"
  salutation: "महोदय,"
  closingLabel: "भवदीय,"
  applicantSignatureLines:
    - "सूचक / निवेदक"
    - "नाम: {{informant_name}} ({{informant_relation}})"
    - "नागरिकता नं.: {{informant_citizenship}}"
    - "ठेगाना: {{permanent_address}}"
    - "सम्पर्क नं.: {{phone}}"
  tapasilTitle: "तपसिल (मृतकको विवरण)"
  tapasilType: key-value
  tapasilRows:
    - label: "मृतकको पूरा नाम"
      value: "{{deceased_name}}"
    - label: "मृतकको नागरिकता नं."
      value: "{{deceased_citizenship}}"
    - label: "निधन मिति र स्थान"
      value: "मिति {{death_date_bs}} — {{death_place}}"
    - label: "मृत्युको कारण"
      value: "{{death_cause}}"
    - label: "स्थायी ठेगाना"
      value: "{{permanent_address}}"
  attachments:
    - "मृतकको नेपाली नागरिकता प्रमाणपत्रको प्रतिलिपि"
    - "सूचकको नेपाली नागरिकता प्रमाणपत्रको प्रतिलिपि"
    - "अस्पतालको मृत्यु प्रमाणपत्र / अन्त्येष्टि रसिद (भएमा)"
---
उपरोक्त सम्बन्धमा {{permanent_address}} निवासी मेरो {{informant_relation}} पर्ने {{deceased_name}} (नागरिकता नं. {{deceased_citizenship}}) को मिति {{death_date_bs}} मा {{death_place}} मा {{death_cause}} बाट निधन भएको व्यहोरा अवगत गराउँदछु ।

अतः प्रचलित राष्ट्रिय परिचयपत्र तथा पञ्जिकरण ऐन, २०७६ बमोजिम तपसिल अनुसार मृत्यु दर्ता गरी आधिकारिक मृत्यु दर्ता प्रमाणपत्र उपलब्ध गराइदिनुहुन आवश्यक कागजातहरू संलग्न राखी श्रीमान् समक्ष सादर अनुरोध गर्दछु ।
