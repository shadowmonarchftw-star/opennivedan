---
slug: sawari-kharid-bikri
category: rent
layout: agreement
title:
  en: Vehicle Sale & Purchase Agreement
  ne: सवारी साधन खरिद बिक्री करारनामा
summary:
  en: Standard Nepali private sale deed for motorcycles, scooters, or cars protecting both seller and buyer until official Transport Management Office (Yatayat) ownership transfer.
  ne: मोटरसाइकल, स्कुटर वा कार निजी रूपमा खरिद बिक्री गर्दा यातायात कार्यालयबाट नामसारी हुनुअघि दुवै पक्षलाई सुरक्षित राख्ने सवारी खरिद बिक्री करारनामा।
office:
  en: Mutual Signing -> Transport Management Office (Yatayat)
  ne: आपसी करारनामा -> यातायात व्यवस्था कार्यालय (नामसारी)
estimatedTime:
  en: Same day (transfer at Yatayat later)
  ne: सोही दिन
officialFee:
  en: Free agreement (Yatayat transfer tax applies separately)
  ne: करारनामा निःशुल्क (यातायात नामसारी कर छुट्टै लाग्छ)
lastVerified: ""
aiExample:
  en: "bike kharid bikri ko lagi Nepali kararnama banaunu cha"
  ne: "bike kharid bikri kararnama"
documents:
  - id: bluebook
    required: true
    title:
      en: Original Bluebook (Sawari Darta Kitab) & Copy
      ne: सक्कल सवारी दर्ता किताब (ब्लुबुक) र प्रतिलिपि
    note:
      en: Verify engine number, chassis number, and current tax renewal stamp.
      ne: इन्जिन नं., चेसिस नं. र वार्षिक कर नवीकरण रुजु गर्नुहोस्।
  - id: ids
    required: true
    title:
      en: Seller's & Buyer's Citizenship Certificate Copies
      ne: विक्रेता र क्रेता दुवैको नागरिकता प्रमाणपत्रको प्रतिलिपि
    note:
      en: Carry originals during signing and at Yatayat transfer.
      ne: सक्कल नागरिकता रुजु गर्नुहोस्।
  - id: two-copies
    required: true
    title:
      en: Two Signed Copies + Thumbprints & Witnesses
      ne: २ प्रति प्रिन्ट, औंठाछाप र साक्षीहरू
    note:
      en: Toggle on "Thumbprint (औंठाछाप)" before printing.
      ne: विक्रेता र क्रेता दुवैले एक–एक प्रति सुरक्षित राख्नुहोस्।
steps:
  - title:
      en: Cross-check Bluebook, Chassis/Engine No. & Traffic Fines
      ne: ब्लुबुक, इन्जिन/चेसिस नं. र जरिवाना रुजु
    detail:
      en: Confirm annual vehicle tax is cleared and no unpaid traffic e-challan or bank loan lien remains.
      ne: वार्षिक कर तिरेको र ट्राफिक जरिवाना वा बैंक धितो बाँकी नरहेको यकिन गर्नुहोस्।
  - title:
      en: Sign the Agreement with Two Witnesses & Hand Over Payment
      ne: साक्षी रोहवरमा हस्ताक्षर र रकम भुक्तानी
    detail:
      en: Record exact handover date & time so responsibility for traffic fines/accidents transfers cleanly.
      ne: सवारी बुझबुझारथको मिति र समय स्पष्ट लेख्नुहोस्।
  - title:
      en: Complete Official Ownership Transfer (Namsari) at Yatayat
      ne: यातायात व्यवस्था कार्यालयमा आधिकारिक नामसारी
    detail:
      en: Both parties must visit the Transport Management Office promptly to legally transfer the Bluebook name.
      ne: यथाशीघ्र यातायात कार्यालयबाट ब्लुबुक नामसारी सम्पन्न गर्नुहोस्।
notes:
  - en: This agreement protects both parties temporarily — full legal ownership only transfers after Yatayat Office Namsari.
    ne: यो करारनामा अस्थायी सुरक्षा मात्र हो; पूर्ण कानूनी स्वामित्व यातायात कार्यालयको नामसारी पछि मात्र सर्दछ।
fields:
  - name: date_bs
    label:
      en: Agreement Date (B.S.)
      ne: करारनामा मिति (वि.सं.)
    section: parties
    type: date_bs
    sampleValue: "२०८३/०९/०७"
    required: true
  - name: seller_name
    label:
      en: Seller Name (First Party)
      ne: विक्रेताको नाम (प्रथम पक्ष)
    section: parties
    type: text
    sampleValue: "विक्रेताको नाम (उदाहरण)"
    required: true
  - name: seller_address
    label:
      en: Seller Address
      ne: विक्रेताको ठेगाना
    section: parties
    type: text
    sampleValue: "काठमाडौं महानगरपालिका (उदाहरण)"
    required: true
  - name: seller_citizenship
    label:
      en: Seller Citizenship No.
      ne: विक्रेताको नागरिकता नं.
    section: parties
    type: text
    sampleValue: "००-००-००-०००००"
    required: true
  - name: seller_phone
    label:
      en: Seller Phone No.
      ne: विक्रेताको सम्पर्क नं.
    section: parties
    type: text
    sampleValue: "९८XXXXXXXX"
  - name: buyer_name
    label:
      en: Buyer Name (Second Party)
      ne: क्रेताको नाम (द्वितीय पक्ष)
    section: parties
    type: text
    sampleValue: "क्रेताको नाम (उदाहरण)"
    required: true
  - name: buyer_address
    label:
      en: Buyer Address
      ne: क्रेताको ठेगाना
    section: parties
    type: text
    sampleValue: "ललितपुर महानगरपालिका (उदाहरण)"
    required: true
  - name: buyer_citizenship
    label:
      en: Buyer Citizenship No.
      ne: क्रेताको नागरिकता नं.
    section: parties
    type: text
    sampleValue: "००-००-००-०००००"
    required: true
  - name: buyer_phone
    label:
      en: Buyer Phone No.
      ne: क्रेताको सम्पर्क नं.
    section: parties
    type: text
    sampleValue: "९८XXXXXXXX"
  - name: vehicle_type
    label:
      en: Vehicle Type / Brand / Model
      ne: सवारीको किसिम / मोडेल
    section: terms
    type: text
    sampleValue: "मोटरसाइकल / स्कुटर / कार (उदाहरण)"
    required: true
  - name: vehicle_no
    label:
      en: Registration / Number Plate
      ne: सवारी दर्ता नं.
    section: terms
    type: text
    sampleValue: "बा.प्र. ०२-००० प ००००"
    required: true
  - name: engine_no
    label:
      en: Engine No.
      ne: इन्जिन नं.
    section: terms
    type: text
    sampleValue: "ENG-००००००"
    required: true
  - name: chassis_no
    label:
      en: Chassis No.
      ne: चेसिस नं.
    section: terms
    type: text
    sampleValue: "CHS-००००००"
    required: true
  - name: sale_price_npr
    label:
      en: Agreed Total Price (NPR)
      ne: कुल बिक्री रकम (रु.)
    section: terms
    type: text
    sampleValue: "१,५०,०००/-"
    required: true
  - name: transfer_days
    label:
      en: Yatayat Transfer Deadline (Days)
      ne: नामसारी गर्ने म्याद (दिन)
    section: terms
    type: text
    sampleValue: "१५"
    required: true
nivedan:
  title: "सवारी साधन खरिद बिक्री करारनामा पत्र"
  dateField: date_bs
  partyOneTitle: "प्रथम पक्ष (विक्रेता)"
  partyOneLines:
    - "नाम: {{seller_name}}"
    - "ठेगाना: {{seller_address}}"
    - "नागरिकता नं.: {{seller_citizenship}}"
    - "सम्पर्क नं.: {{seller_phone}}"
  partyTwoTitle: "द्वितीय पक्ष (क्रेता)"
  partyTwoLines:
    - "नाम: {{buyer_name}}"
    - "ठेगाना: {{buyer_address}}"
    - "नागरिकता नं.: {{buyer_citizenship}}"
    - "सम्पर्क नं.: {{buyer_phone}}"
  witnessLabel: "साक्षीहरू"
  witnessCount: 2
---
प्रथम पक्ष {{seller_address}} निवासी (नागरिकता नं. {{seller_citizenship}}) श्री {{seller_name}} ("विक्रेता") र द्वितीय पक्ष {{buyer_address}} निवासी (नागरिकता नं. {{buyer_citizenship}}) श्री {{buyer_name}} ("क्रेता") का बीच देहाय विवरणको सवारी साधन रु. {{sale_price_npr}}/- मा राजीखुसीले खरिद बिक्री गर्ने आपसी सहमति भई यो करारनामामा सहीछाप गरियो ।

१. सवारी विवरण: किसिम/मोडेल {{vehicle_type}}, दर्ता नं. {{vehicle_no}}, इन्जिन नं. {{engine_no}}, चेसिस नं. {{chassis_no}} ।

२. स्वामित्व र दायित्व: मिति {{date_bs}} भन्दा अघिको सवारी कर, ट्राफिक जरिवाना र अन्य कुनै दायित्व प्रथम पक्ष (विक्रेता) को हुनेछ । हस्ताक्षर भई सवारी बुझबुझारथ भएपछिको सम्पूर्ण कानूनी, ट्राफिक तथा दुर्घटनाजन्य दायित्व द्वितीय पक्ष (क्रेता) को हुनेछ ।

३. नामसारी म्याद: यातायात व्यवस्था कार्यालयबाट यो करारनामा भएको मितिले {{transfer_days}} दिनभित्र दुवै पक्ष उपस्थित भई आधिकारिक नामसारी सम्पन्न गर्नेछौं । नामसारीमा लाग्ने प्रचलित शुल्क द्वितीय पक्षले व्यहोर्नेछ ।

४. कागजात हस्तान्तरण: विक्रेताले सक्कल ब्लुबुक, चालु कर तिरेको रसिद र नागरिकताको प्रतिलिपि क्रेतालाई बुझाइसकेको र कुल बिक्री रकम बुझिसकेको व्यहोरा प्रमाणित गरिन्छ ।
