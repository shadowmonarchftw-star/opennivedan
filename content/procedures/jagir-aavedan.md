---
slug: jagir-aavedan
category: employment
layout: nivedan
title:
  en: Formal Nepali Job Application
  ne: रोजगारी / जागिर आवेदन निवेदन
summary:
  en: Authentic formal Nepali application letter (Darakhasta / Aavedan Patra) for applying to offices, schools, cooperatives, banks, NGOs, or local government vacancies.
  ne: विद्यालय, सहकारी, बैंक, संघ–संस्था वा स्थानीय तहमा खुलाइएको पदमा आवेदन दिन लेखिने औपचारिक नेपाली जागिर आवेदन पत्र।
office:
  en: Hiring Organization / HR Department
  ne: सम्बन्धित कार्यालय / मानव संसाधन शाखा
estimatedTime:
  en: Instant (draft & print or email)
  ne: तुरुन्त तयार
officialFee:
  en: Free
  ne: निःशुल्क
lastVerified: ""
aiExample:
  en: "lekhapal pad ko lagi jagir aavedan patra lekhnu cha"
  ne: "office ma jagir aavedan nivedan"
documents:
  - id: cv
    required: true
    title:
      en: Updated CV / Bio-data
      ne: अद्यावधिक बायोडाटा (CV)
    note:
      en: Highlight relevant education, training, and work experience.
      ne: शिक्षा, तालिम र अनुभव स्पष्ट उल्लेख गर्नुहोस्।
  - id: certificates
    required: true
    title:
      en: Academic Certificates & Citizenship Copy
      ne: शैक्षिक प्रमाणपत्र र नागरिकता प्रमाणपत्रको प्रतिलिपि
    note:
      en: Attach self-attested copies if submitting in person.
      ne: प्रत्यक्ष बुझाउँदा प्रतिलिपिमा स्व-प्रमाणित सही गर्नुहोस्।
  - id: photos
    required: true
    title:
      en: Passport-size Photo (1–2 copies)
      ne: पासपोर्ट साइजको फोटो (१–२ प्रति)
    note:
      en: Toggle on "Photo box (फोटो)" in the builder toolbar if needed.
      ne: आवश्यक परे फोटो कोठा चालु गर्नुहोस्।
steps:
  - title:
      en: Customize position title, notice date & qualifications
      ne: पद, सूचना मिति र योग्यता विवरण भर्ने
    detail:
      en: Match the exact job title and advertisement/notice number from the vacancy announcement.
      ne: विज्ञापनमा उल्लेखित पद र सूचना नं. ठ्याक्कै लेख्नुहोस्।
  - title:
      en: Attach CV + copies & submit before deadline
      ne: बायोडाटा र कागजात संलग्न गरी पेश गर्ने
    detail:
      en: Print or export `.docx` / PDF and submit before the vacancy deadline.
      ne: म्यादभित्र सम्बन्धित कार्यालय वा इमेलमा पेश गर्नुहोस्।
notes:
  - en: Keep the job application concise (1 clean A4 page) and attach details in your CV.
    ne: आवेदन पत्र एक सफा A4 पानामा सीमित राख्नुहोस् र विस्तृत विवरण CV मा राख्नुहोस्।
fields:
  - name: date_bs
    label:
      en: Date (B.S.)
      ne: मिति (वि.सं.)
    section: office
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: org_name
    label:
      en: Organization / Company / Office Name
      ne: कार्यालय / संस्थाको नाम
    section: office
    type: text
    sampleValue: "संस्था / कार्यालयको नाम (उदाहरण)"
    required: true
  - name: org_address
    label:
      en: Organization Address
      ne: कार्यालयको ठेगाना
    section: office
    type: text
    sampleValue: "काठमाडौं"
    required: true
  - name: position_title
    label:
      en: Position Applied For
      ne: आवेदन गरिएको पद
    section: details
    type: text
    sampleValue: "लेखापाल / प्रशासन सहायक (उदाहरण)"
    required: true
  - name: vacancy_source
    label:
      en: Advertisement / Notice Reference
      ne: विज्ञापन स्रोत / मिति
    section: details
    type: text
    sampleValue: "मिति २०८३/०९/०१ मा प्रकाशित सूचना"
    required: true
  - name: qualification
    label:
      en: Highest Education & Experience
      ne: शैक्षिक योग्यता र अनुभव
    section: details
    type: textarea
    sampleValue: "व्यवस्थापन संकायमा स्नातक उत्तीर्ण तथा २ वर्षको सम्बन्धित कार्य अनुभव।"
    required: true
  - name: applicant_name
    label:
      en: Applicant Full Name
      ne: निवेदकको पूरा नाम
    section: applicant
    type: text
    sampleValue: "निवेदकको नाम (उदाहरण)"
    required: true
  - name: applicant_address
    label:
      en: Address
      ne: ठेगाना
    section: applicant
    type: text
    sampleValue: "ललितपुर महानगरपालिका (उदाहरण)"
    required: true
  - name: citizenship_no
    label:
      en: Citizenship No.
      ne: नागरिकता नं.
    section: applicant
    type: text
    sampleValue: "००-००-००-०००००"
  - name: phone
    label:
      en: Phone / Email
      ne: सम्पर्क नं. / इमेल
    section: applicant
    type: text
    sampleValue: "९८XXXXXXXX"
    required: true
nivedan:
  dateField: date_bs
  recipientLines:
    - "श्रीमान् प्रमुखज्यू / मानव संसाधन प्रमुखज्यू,"
    - "{{org_name}},"
    - "{{org_address}} ।"
  subject: "{{position_title}} पदमा रोजगारी आवेदन ।"
  salutation: "महोदय,"
  closingLabel: "भवदीय,"
  applicantSignatureLines:
    - "निवेदक"
    - "नाम: {{applicant_name}}"
    - "ठेगाना: {{applicant_address}}"
    - "नागरिकता नं.: {{citizenship_no}}"
    - "सम्पर्क नं.: {{phone}}"
  tapasilTitle: "तपसिल (संक्षिप्त विवरण)"
  tapasilType: key-value
  tapasilRows:
    - label: "आवेदन गरिएको पद"
      value: "{{position_title}}"
    - label: "शैक्षिक योग्यता / अनुभव"
      value: "{{qualification}}"
    - label: "सम्पर्क नं."
      value: "{{phone}}"
  attachments:
    - "अद्यावधिक बायोडाटा (CV)"
    - "शैक्षिक प्रमाणपत्रहरूको प्रतिलिपि"
    - "नेपाली नागरिकता प्रमाणपत्रको प्रतिलिपि"
    - "हालसालै खिचेको पासपोर्ट साइजको फोटो"
---
उपरोक्त सम्बन्धमा यस {{org_name}} को {{vacancy_source}} अनुसार {{position_title}} पदका लागि योग्य उम्मेदवारको आवेदन आह्वान भएको हुनाले आवश्यक शैक्षिक योग्यता तथा अनुभव प्राप्त म निवेदक {{applicant_name}} ले यसै निवेदन साथ बायोडाटा र प्रमाणपत्रहरू संलग्न राखी आवेदन पेश गरेको छु ।

मेरो शैक्षिक योग्यता तथा अनुभव: {{qualification}}

यदि मलाई उक्त पदमा सेवा गर्ने अवसर प्रदान गरिएमा संस्थाको नियम, अनुशासन र उद्देश्य अनुरूप पूर्ण इमान्दारिता र जिम्मेवारीपूर्वक कार्यसम्पादन गर्ने प्रतिबद्धता व्यक्त गर्दै मलाई छनौट प्रक्रियामा समावेश गरिदिनुहुन श्रीमान् समक्ष सादर अनुरोध गर्दछु ।
