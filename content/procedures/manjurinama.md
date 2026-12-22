---
slug: manjurinama
category: rent
layout: nivedan
title:
  en: Formal Consent Letter (Manjurinama)
  ne: मञ्जुरीनामा / सहमति पत्र
summary:
  en: Formal Nepali consent/no-objection deed authorizing a family member, business, or office to act on a property, vehicle, minor travel, or administrative matter.
  ne: जग्गा नामसारी, व्यवसाय दर्ता, बैंक कर्जा, घर बहाल, वा सरकारी प्रक्रियामा परिवारका सदस्य वा अन्य पक्षलाई सहमति दिन लेखिने आधिकारिक मञ्जुरीनामा पत्र।
office:
  en: Concerned Ward / Malpot / Bank / Notary Office
  ne: सम्बन्धित वडा / मालपोत / बैंक वा नोटरी कार्यालय
estimatedTime:
  en: Same day (draft, sign & thumbprint)
  ne: सोही दिन (तयार गरी सहीछाप)
officialFee:
  en: Free self-draft (Notary/Stamp NPR 200–500 if notarized)
  ne: मस्यौदा निःशुल्क (नोटरी प्रमाणिकरणमा रु. २००–५००)
lastVerified: ""
aiExample:
  en: "jagga ko kam ko lagi chhora lai manjurinama dina chahiyo"
  ne: "manjurinama sahmati patra lekhnu cha"
documents:
  - id: grantor-id
    required: true
    title:
      en: Citizenship Copy of Person Giving Consent
      ne: मञ्जुरी दिने व्यक्तिको नागरिकता प्रमाणपत्रको प्रतिलिपि
    note:
      en: Original required if signing at Malpot, Bank, or Notary Public.
      ne: मालपोत, बैंक वा नोटरीमा सक्कल अनिवार्य।
  - id: grantee-id
    required: true
    title:
      en: Citizenship / ID Copy of Authorized Person
      ne: मञ्जुरी पाउने व्यक्तिको नागरिकता प्रतिलिपि
    note:
      en: Ensure names match official records.
      ne: नाम, थर र नागरिकता नम्बर स्पष्ट हुनुपर्छ।
  - id: supporting-doc
    required: false
    title:
      en: Supporting Proof (Lalpurja / Bluebook / Firm Reg.)
      ne: सम्बन्धित प्रमाण (लालपुर्जा / ब्लुबुक / फर्म दर्ता)
    note:
      en: Attach if consenting for land, house, or business use.
      ne: घरजग्गा वा व्यवसाय प्रयोजनमा संलग्न गर्नुहोस्।
steps:
  - title:
      en: Fill Grantor, Grantee & Exact Scope of Consent
      ne: मञ्जुरी दिने, पाउने र विषय स्पष्ट भर्ने
    detail:
      en: Clearly specify the exact task, property plot, or duration so the consent cannot be misused beyond intent.
      ne: मञ्जुरी कुन काम र कुन सम्पत्ति/प्रयोजनका लागि हो भनी स्पष्ट खुलाउनुहोस्।
  - title:
      en: Print, enable Thumbprint Boxes & sign before witnesses
      ne: प्रिन्ट गरी औंठाछाप र साक्षी रोहवरमा हस्ताक्षर
    detail:
      en: Toggle on "Thumbprint (औंठाछाप)" in the builder toolbar before printing for Ward/Malpot acceptance.
      ne: प्रिन्ट गर्नुअघि औंठाछाप विकल्प चालु गरी सहीछाप गर्नुहोस्।
notes:
  - en: For land sales or legal representation from abroad, consult a licensed advocate or Nepali Embassy for a formal Power of Attorney (Adhikrit Warisnama).
    ne: जग्गा बेचबिखन वा विदेशबाट प्रतिनिधि पठाउँदा अधिकृत वारेसनामा आवश्यक पर्छ; कानून व्यवसायीको सल्लाह लिनुहोस्।
fields:
  - name: date_bs
    label:
      en: Date (B.S.)
      ne: मिति (वि.सं.)
    section: office
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: addressee_office
    label:
      en: Addressed Office / Authority
      ne: सम्बोधित कार्यालय / निकाय
    section: office
    type: text
    sampleValue: "सम्बन्धित वडा कार्यालय / मालपोत कार्यालय"
    required: true
  - name: district
    label:
      en: District
      ne: जिल्ला
    section: office
    type: text
    sampleValue: "काठमाडौं"
    required: true
  - name: grantor_name
    label:
      en: Person Giving Consent (Grantor)
      ne: मञ्जुरी दिनेको पूरा नाम
    section: parties
    type: text
    sampleValue: "मञ्जुरी दिनेको नाम (उदाहरण)"
    required: true
  - name: grantor_citizenship
    label:
      en: Grantor's Citizenship No.
      ne: मञ्जुरी दिनेको नागरिकता नं.
    section: parties
    type: text
    sampleValue: "००-००-००-०००००"
    required: true
  - name: grantor_address
    label:
      en: Grantor's Address
      ne: मञ्जुरी दिनेको ठेगाना
    section: parties
    type: text
    sampleValue: "काठमाडौं महानगरपालिका वडा नं. १०"
    required: true
  - name: grantee_name
    label:
      en: Person Receiving Consent (Grantee)
      ne: मञ्जुरी पाउनेको पूरा नाम
    section: parties
    type: text
    sampleValue: "मञ्जुरी पाउनेको नाम (उदाहरण)"
    required: true
  - name: grantee_relation
    label:
      en: Relationship
      ne: आपसी नाता
    section: parties
    type: text
    sampleValue: "परिवारको सदस्य / साझेदार"
    required: true
  - name: grantee_citizenship
    label:
      en: Grantee's Citizenship No.
      ne: मञ्जुरी पाउनेको नागरिकता नं.
    section: parties
    type: text
    sampleValue: "००-००-००-०००००"
    required: true
  - name: consent_purpose
    label:
      en: Exact Matter / Scope of Consent
      ne: मञ्जुरी दिइएको विषय / काम
    section: details
    type: textarea
    sampleValue: "मेरो नाममा रहेको घर/जग्गामा फर्म/व्यवसाय सञ्चालन गर्न र सो सम्बन्धी आधिकारिक दर्ता प्रक्रिया पूरा गर्न।"
    required: true
  - name: phone
    label:
      en: Grantor Phone No.
      ne: सम्पर्क नं.
    section: applicant
    type: text
    sampleValue: "९८XXXXXXXX"
nivedan:
  dateField: date_bs
  recipientLines:
    - "श्रीमान् प्रमुखज्यू / सम्बन्धित अधिकारीज्यू,"
    - "{{addressee_office}},"
    - "{{district}} ।"
  subject: "मञ्जुरीनामा / सहमति पत्र ।"
  salutation: "महोदय,"
  closingLabel: "मञ्जुरी दिने,"
  applicantSignatureLines:
    - "नाम: {{grantor_name}}"
    - "नागरिकता नं.: {{grantor_citizenship}}"
    - "ठेगाना: {{grantor_address}}"
    - "सम्पर्क नं.: {{phone}}"
  tapasilTitle: "तपसिल (मञ्जुरी दिने र पाउनेको विवरण)"
  tapasilType: key-value
  tapasilRows:
    - label: "मञ्जुरी दिने"
      value: "{{grantor_name}} (ना.नं. {{grantor_citizenship}})"
    - label: "मञ्जुरी पाउने"
      value: "{{grantee_name}} — {{grantee_relation}} (ना.नं. {{grantee_citizenship}})"
    - label: "मञ्जुरीको विषय"
      value: "{{consent_purpose}}"
  attachments:
    - "मञ्जुरी दिने व्यक्तिको नागरिकता प्रमाणपत्रको प्रतिलिपि"
    - "मञ्जुरी पाउने व्यक्तिको नागरिकता प्रमाणपत्रको प्रतिलिपि"
---
उपरोक्त सम्बन्धमा म {{grantor_address}} निवासी {{grantor_name}} (नागरिकता नं. {{grantor_citizenship}}) ले मेरो राजीखुसी र पूर्ण होस-हवासमा मेरो {{grantee_relation}} पर्ने {{grantee_name}} (नागरिकता नं. {{grantee_citizenship}}) लाई {{consent_purpose}} यसमा मेरो वा मेरा अन्य कुनै पक्षको कुनै दाबी विरोध नरहेको व्यहोरा प्रमाणित गरी यो मञ्जुरीनामा पत्रमा सहीछाप गरिदिएको छु ।

यदि भविष्यमा कुनै कानूनी वा प्रक्रियागत प्रश्न उठेमा यसै मञ्जुरीनामा बमोजिम सहुँला बुझाउँला भनी व्यहोरा सादर निवेदन गर्दछु ।
