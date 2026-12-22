---
slug: rajinama-patra
category: employment
layout: nivedan
title:
  en: Official Resignation Letter (Rajinama)
  ne: आधिकारिक राजीनामा पत्र
summary:
  en: Respectful, professionally worded formal Nepali resignation letter with effective last working date, notice period acknowledgment, and experience letter request.
  ne: कार्यालय वा संस्थाबाट ससम्मान राजीनामा दिन, सूचना अवधि र अन्तिम कार्यदिन उल्लेख गरी अनुभव प्रमाणपत्र समेत माग गर्ने औपचारिक राजीनामा पत्र।
office:
  en: Employer / HR / Department Head
  ne: रोजगारदाता / प्रमुख / मानव संसाधन शाखा
estimatedTime:
  en: Instant (draft & print or email)
  ne: तुरुन्त तयार
officialFee:
  en: Free
  ne: निःशुल्क
lastVerified: ""
aiExample:
  en: "mero office bata 15 din ko notice diyera rajinama patra lekhnu cha"
  ne: "office bata rajinama patra lekhnu cha"
documents:
  - id: handover-list
    required: false
    title:
      en: Work Handover Notes & Company Assets Checklist
      ne: कार्य बुझबुझारथ विवरण र संस्थाका सामग्री (ल्यापटप/आईडी कार्ड)
    note:
      en: Return company property smoothly before your last working day.
      ne: अन्तिम कार्यदिनअघि जिम्मेवारी र सामग्री बुझाउनुहोस्।
  - id: resignation-copy
    required: true
    title:
      en: Signed Resignation Letter (Keep One Acknowledged Copy)
      ne: हस्ताक्षरित राजीनामा पत्र (दर्ता/बुझाइएको १ प्रति आफूसँग राख्नुहोस्)
    note:
      en: Request written acceptance and an Experience Certificate (Anubhav Pramanpatra).
      ne: राजीनामा स्वीकृति र अनुभव प्रमाणपत्र लिनुहोस्।
steps:
  - title:
      en: Check notice period in your appointment letter
      ne: नियुक्ति पत्रमा भएको सूचना अवधि हेर्ने
    detail:
      en: Verify whether your contract requires 15, 30, or 35 days' prior notice before leaving.
      ne: १५, ३० वा ३५ दिनअघि सूचना दिनुपर्ने शर्त रुजु गर्नुहोस्।
  - title:
      en: Submit letter, complete handover & collect Experience Letter
      ne: पत्र बुझाई बुझबुझारथ र अनुभव प्रमाणपत्र लिने
    detail:
      en: Maintain professional goodwill and request final salary settlement + Experience Certificate.
      ne: बाँकी पारिश्रमिक हिसाब र अनुभव प्रमाणपत्र प्राप्त गर्नुहोस्।
notes:
  - en: Keep a copy of your signed acceptance and Experience Certificate — future employers and visas frequently require it.
    ne: भविष्यको रोजगारी र भिसाका लागि अनुभव प्रमाणपत्र र स्वीकृत राजीनामाको प्रति सुरक्षित राख्नुहोस्।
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
      en: Company / Office / School Name
      ne: कार्यालय / संस्थाको नाम
    section: office
    type: text
    sampleValue: "संस्था / कार्यालयको नाम (उदाहरण)"
    required: true
  - name: org_address
    label:
      en: Office Location
      ne: कार्यालयको ठेगाना
    section: office
    type: text
    sampleValue: "काठमाडौं"
    required: true
  - name: applicant_name
    label:
      en: Employee Full Name
      ne: कर्मचारीको पूरा नाम
    section: applicant
    type: text
    sampleValue: "कर्मचारीको नाम (उदाहरण)"
    required: true
  - name: position_title
    label:
      en: Current Position / Designation
      ne: हालको पद
    section: applicant
    type: text
    sampleValue: "अधिकृत / सहायक (उदाहरण)"
    required: true
  - name: last_working_date_bs
    label:
      en: Effective Last Working Date (B.S.)
      ne: राजीनामा लागू हुने / अन्तिम कार्यदिन (वि.सं.)
    section: details
    type: date_bs
    sampleValue: "२०८३/०९/२२"
    required: true
  - name: reason
    label:
      en: Reason for Resignation
      ne: राजीनामा दिनुपर्ने कारण
    section: details
    type: text
    sampleValue: "व्यक्तिगत / घरायसी तथा उच्च अध्ययन कारण"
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
    - "श्रीमान् प्रमुखज्यू / मानव संसाधन प्रमुखज्यू,"
    - "{{org_name}},"
    - "{{org_address}} ।"
  subject: "राजीनामा स्वीकृत गरिपाउँ ।"
  salutation: "महोदय,"
  closingLabel: "भवदीय,"
  applicantSignatureLines:
    - "निवेदक"
    - "नाम: {{applicant_name}}"
    - "पद: {{position_title}}"
    - "सम्पर्क नं.: {{phone}}"
  tapasilTitle: "तपसिल (राजीनामा विवरण)"
  tapasilType: key-value
  tapasilRows:
    - label: "कर्मचारीको नाम / पद"
      value: "{{applicant_name}} ({{position_title}})"
    - label: "अन्तिम कार्यदिन"
      value: "मिति {{last_working_date_bs}}"
    - label: "कारण"
      value: "{{reason}}"
---
उपरोक्त सम्बन्धमा म निवेदक {{applicant_name}} यस {{org_name}} मा {{position_title}} पदमा कार्यरत रहँदै आएकोमा {{reason}} हुनाले मिति {{last_working_date_bs}} देखि लागू हुने गरी उक्त पदबाट राजीनामा दिन चाहेको व्यहोरा सादर अनुरोध गर्दछु ।

यस अवधिमा मैले प्राप्त गरेको सहयोग, मार्गदर्शन र अवसरका लागि सम्पूर्ण व्यवस्थापन तथा सहकर्मीहरूप्रति हार्दिक धन्यवाद व्यक्त गर्दछु । मेरो जिम्मामा रहेका सम्पूर्ण कार्य तथा सामग्रीहरू नियमानुसार बुझबुझारथ गर्ने प्रतिबद्धता व्यक्त गर्दै राजीनामा स्वीकृत गरी अनुभव प्रमाणपत्र तथा बाँकी हिसाब फछ्र्यौट गरिदिनुहुन श्रीमान् समक्ष सादर अनुरोध गर्दछु ।
