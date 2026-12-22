---
slug: school-leave-application
category: education
layout: nivedan
title:
  en: Leave Application (School / College / Office)
  ne: बिदा स्वीकृति निवेदन (विद्यालय / कलेज / कार्यालय)
summary:
  en: Authentic formal Nepali leave application (Bida Nivedan) suitable for students requesting sick/personal leave or employees requesting leave from an office.
  ne: विद्यालय, कलेज वा कार्यालयमा बिरामी बिदा वा घरायसी कामका लागि पेश गरिने औपचारिक नेपाली बिदा निवेदन ढाँचा।
office:
  en: School / College / Office Administration
  ne: विद्यालय / कलेज / कार्यालय प्रशासन
estimatedTime:
  en: Instant (draft & print or copy)
  ne: तुरुन्त तयार
officialFee:
  en: Free
  ne: निःशुल्क
lastVerified: ""
aiExample:
  en: "malai birami bhayera 3 din ko bida nivedan lekhnu cha"
  ne: "birami bida nivedan school ko lagi"
documents:
  - id: medical-slip
    required: false
    title:
      en: Doctor's Prescription / Medical Certificate (for sick leave > 3 days)
      ne: चिकित्सकको पुर्जा / मेडिकल रिपोर्ट (लामो बिरामी बिदा भएमा)
    note:
      en: Often requested for extended sick leave or missing exams.
      ne: परीक्षा छुटेमा वा लामो बिदामा आवश्यक पर्न सक्छ।
  - id: leave-letter
    required: true
    title:
      en: Signed Leave Application
      ne: हस्ताक्षरित बिदा निवेदन पत्र
    note:
      en: Guardians may sign for younger school students.
      ne: साना विद्यार्थीको हकमा अभिभावकको हस्ताक्षर सहित।
steps:
  - title:
      en: Fill leave dates, type, and reason
      ne: बिदाको मिति, प्रकार र कारण भर्ने
    detail:
      en: Choose Sick Leave, Personal/Home Leave, or Festival Leave and select exact B.S. start/end dates.
      ne: बिरामी, घरायसी वा अन्य बिदा छानी मिति स्पष्ट लेख्नुहोस्।
  - title:
      en: Print or Copy to send on WhatsApp / Viber / Email
      ne: प्रिन्ट वा कपी गरी पठाउने
    detail:
      en: Hand the printed sheet to the class teacher/HR or tap Copy Unicode / WhatsApp to send immediately.
      ne: प्रिन्ट गरी बुझाउनुहोस् वा कपी/ह्वाट्सएप मार्फत पठाउनुहोस्।
notes:
  - en: Inform your teacher or supervisor early on exam days or shift schedules.
    ne: परीक्षा वा महत्वपूर्ण कार्यको दिन अग्रिम जानकारी दिनु उपयुक्त हुन्छ।
fields:
  - name: date_bs
    label:
      en: Date (B.S.)
      ne: मिति (वि.सं.)
    section: office
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: recipient_title
    label:
      en: Recipient Title
      ne: सम्बोधन पद
    section: office
    type: text
    sampleValue: "श्रीमान् प्रधानाध्यापकज्यू / प्रमुखज्यू,"
    required: true
  - name: institution_name
    label:
      en: School / College / Office Name
      ne: विद्यालय / कलेज / कार्यालयको नाम
    section: office
    type: text
    sampleValue: "संस्था / विद्यालयको नाम (उदाहरण)"
    required: true
  - name: institution_address
    label:
      en: Location / District
      ne: ठेगाना
    section: office
    type: text
    sampleValue: "काठमाडौं"
    required: true
  - name: applicant_name
    label:
      en: Student / Employee Full Name
      ne: विद्यार्थी / कर्मचारीको नाम
    section: applicant
    type: text
    sampleValue: "निवेदकको नाम (उदाहरण)"
    required: true
  - name: class_or_role
    label:
      en: Class / Section / Roll No. or Position
      ne: कक्षा / रोल नं. वा पद
    section: applicant
    type: text
    sampleValue: "कक्षा / विभाग / रोल नं. (उदाहरण)"
    required: true
  - name: phone
    label:
      en: Contact Phone No.
      ne: सम्पर्क नं.
    section: applicant
    type: text
    sampleValue: "९८XXXXXXXX"
  - name: leave_type
    label:
      en: Leave Type
      ne: बिदाको प्रकार
    section: details
    type: select
    defaultValue: "बिरामी बिदा"
    sampleValue: "बिरामी बिदा"
    required: true
    options:
      - value: "बिरामी बिदा"
        label:
          en: Sick Leave
          ne: बिरामी बिदा
      - value: "घरायसी / व्यक्तिगत बिदा"
        label:
          en: Personal / Home Leave
          ne: घरायसी / व्यक्तिगत बिदा
      - value: "आकस्मिक बिदा"
        label:
          en: Emergency Leave
          ne: आकस्मिक बिदा
  - name: from_date_bs
    label:
      en: From Date (B.S.)
      ne: मिति देखि (वि.सं.)
    section: details
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: to_date_bs
    label:
      en: To Date (B.S.)
      ne: मिति सम्म (वि.सं.)
    section: details
    type: date_bs
    sampleValue: "२०८३/०९/०९"
    required: true
  - name: total_days
    label:
      en: Total Days
      ne: जम्मा दिन
    section: details
    type: text
    sampleValue: "३"
    required: true
  - name: reason
    label:
      en: Reason for Leave
      ne: बिदा लिनुपर्ने कारण
    section: details
    type: textarea
    sampleValue: "ज्वरो र स्वास्थ्य समस्याका कारण चिकित्सकले आराम गर्न सल्लाह दिएकाले।"
    required: true
nivedan:
  dateField: date_bs
  recipientLines:
    - "{{recipient_title}}"
    - "{{institution_name}},"
    - "{{institution_address}} ।"
  subject: "{{leave_type}} स्वीकृत गरी पाउँ ।"
  salutation: "महोदय,"
  closingLabel: "भवदीय,"
  applicantSignatureLines:
    - "निवेदक"
    - "नाम: {{applicant_name}}"
    - "कक्षा / पद: {{class_or_role}}"
    - "सम्पर्क नं.: {{phone}}"
  tapasilTitle: "तपसिल (बिदा विवरण)"
  tapasilType: key-value
  tapasilRows:
    - label: "बिदाको प्रकार"
      value: "{{leave_type}}"
    - label: "अवधि"
      value: "मिति {{from_date_bs}} देखि {{to_date_bs}} सम्म (जम्मा {{total_days}} दिन)"
    - label: "कारण"
      value: "{{reason}}"
---
उपरोक्त सम्बन्धमा म यस {{institution_name}} मा {{class_or_role}} मा अध्ययनरत/कार्यरत {{applicant_name}} लाई {{reason}} हुनाले मिति {{from_date_bs}} देखि {{to_date_bs}} सम्म जम्मा {{total_days}} दिन उपस्थित हुन असमर्थ रहेको व्यहोरा जानकारी गराउँदछु ।

अतः उक्त अवधिभरको {{leave_type}} स्वीकृत गरिदिनुहुन श्रीमान् समक्ष सादर अनुरोध गर्दछु ।
