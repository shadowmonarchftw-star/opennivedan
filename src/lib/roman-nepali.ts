// Original, zero-dependency multi-candidate Nepali phonetic IME engine.
// Features ranked everyday & civic frequency mappings, retroflex/dental casing,
// smart nasalization & trailing-vowel variants, and English acronym pass-through.

const ACRONYMS = new Set([
  "PAN",
  "VAT",
  "NID",
  "DAO",
  "IRD",
  "IRO",
  "TSO",
  "OPCR",
  "PDF",
  "BHK",
  "NPR",
  "RS",
  "QR",
  "EBP",
  "OTP",
  "SIM",
  "SMS",
  "URL",
  "ID",
  "DOB",
  "BS",
  "AD",
  "FY",
  "EN",
  "VDC",
]);

// Ranked everyday & civic Nepali lexicon (no personal names).
// First entry is the default commit candidate; remaining entries appear as alternatives.
const LEXICON: Record<string, string[]> = {
  // Core grammar & high-frequency words
  ma: ["मा", "म"],
  malai: ["मलाई"],
  maile: ["मैले"],
  mero: ["मेरो"],
  meri: ["मेरी"],
  hamro: ["हाम्रो"],
  hami: ["हामी"],
  hamilai: ["हामीलाई"],
  tapai: ["तपाईं", "तपाई"],
  tapaiko: ["तपाईंको"],
  tapailai: ["तपाईंलाई"],
  timi: ["तिमी"],
  yo: ["यो"],
  tyo: ["त्यो"],
  yaha: ["यहाँ"],
  tyaha: ["त्यहाँ"],
  ko: ["को"],
  ka: ["का"],
  ki: ["की", "कि"],
  lai: ["लाई"],
  le: ["ले"],
  bata: ["बाट", "बता"],
  sanga: ["सँग", "संग"],
  lagi: ["लागि"],
  ra: ["र"],
  wa: ["वा"],
  tar: ["तर"],
  tara: ["तर", "तारा"],
  pani: ["पनि", "पानी"],
  paani: ["पानी"],
  ho: ["हो"],
  hoina: ["होइन"],
  haina: ["होइन"],
  cha: ["छ", "च"],
  chha: ["छ", "छा"],
  xa: ["छ"],
  chhan: ["छन्"],
  chan: ["छन्"],
  xan: ["छन्"],
  thiyo: ["थियो"],
  thiye: ["थिए"],
  huncha: ["हुन्छ"],
  hunchha: ["हुन्छ"],
  hunxa: ["हुन्छ"],
  hune: ["हुने"],
  hunecha: ["हुनेछ"],
  chahiyo: ["चाहियो"],
  chahincha: ["चाहिन्छ"],
  chahine: ["चाहिने"],
  garnu: ["गर्नु"],
  garnuhos: ["गर्नुहोस्"],
  garna: ["गर्न"],
  garne: ["गर्ने"],
  garera: ["गरेर"],
  gari: ["गरी", "गरि"],
  garidinu: ["गरिदिनु"],
  garidinuhun: ["गरिदिनुहुन"],
  garidiyos: ["गरिदियोस्"],
  nikalnu: ["निकाल्नु"],
  nikalna: ["निकाल्न"],
  banaunu: ["बनाउनु"],
  banauna: ["बनाउन"],
  linu: ["लिनु"],
  dinu: ["दिनु"],
  din: ["दिन", "दीन"],
  patra: ["पत्र"],
  bhayeko: ["भएको"],
  bhaye: ["भए"],
  bhayema: ["भएमा"],
  pareko: ["परेको"],
  parne: ["पर्ने"],
  parcha: ["पर्छ"],
  rakhi: ["राखी", "राखि"],
  rakheko: ["राखेको"],
  pesh: ["पेश"],
  paau: ["पाउँ", "पाउ"],
  paun: ["पाउँ"],
  aaja: ["आज"],
  hijo: ["हिजो"],
  bholi: ["भोलि"],
  sabai: ["सबै"],
  kunai: ["कुनै"],
  ek: ["एक"],
  dui: ["दुई"],
  tin: ["तीन"],
  char: ["चार"],
  paanch: ["पाँच"],
  panch: ["पाँच"],
  ekdam: ["एकदम"],
  ramro: ["राम्रो"],
  thik: ["ठिक", "ठीक"],
  sahi: ["सही", "साहि"],
  sachcho: ["साँचो"],
  namaste: ["नमस्ते"],
  namaskar: ["नमस्कार"],
  dhanyabad: ["धन्यवाद"],

  // Official Nepali Nivedan & administrative phrasing
  shree: ["श्री"],
  shri: ["श्री"],
  shreeman: ["श्रीमान्", "श्रीमान"],
  shreemati: ["श्रीमती"],
  mahodaya: ["महोदय"],
  uparocta: ["उपरोक्त"],
  uparokta: ["उपरोक्त"],
  sambandha: ["सम्बन्ध"],
  sambandhama: ["सम्बन्धमा"],
  tapasil: ["तपसिल"],
  bamojim: ["बमोजिम"],
  dehayeko: ["देहायको"],
  dehayaka: ["देहायका"],
  niyamanusar: ["नियमानुसार"],
  sanlagna: ["संलग्न"],
  byahora: ["व्यहोरा"],
  jankari: ["जानकारी"],
  anurodh: ["अनुरोध"],
  saadar: ["सादर"],
  sadar: ["सादर"],
  gardachu: ["गर्दछु"],
  gardachhu: ["गर्दछु"],
  garauchhu: ["गराउँछु"],
  garauchhau: ["गराउँदछौं"],
  bhabadiya: ["भवदीय"],
  prachalit: ["प्रचलित"],
  kanoon: ["कानून", "कानुन"],
  kanun: ["कानून", "कानुन"],
  aawasyak: ["आवश्यक"],
  awasyak: ["आवश्यक"],
  aawasyakta: ["आवश्यकता"],
  bibaran: ["विवरण"],
  bivaran: ["विवरण"],
  kagajat: ["कागजात"],
  praman: ["प्रमाण"],
  prayojan: ["प्रयोजन"],
  karan: ["कारण"],
  kaifiyat: ["कैफियत"],
  ruju: ["रुजु"],
  janchbujh: ["जाँचबुझ"],
  swikriti: ["स्वीकृति"],
  hastakshar: ["हस्ताक्षर"],
  sahichhap: ["सहीछाप"],
  aunthachhap: ["औंठाछाप"],
  photo: ["फोटो"],
  tikas: ["टिकट"],
  tikat: ["टिकट"],
  hulak: ["हुलाक"],

  // Government offices & geography
  nepal: ["नेपाल"],
  nepali: ["नेपाली"],
  kathmandu: ["काठमाडौं", "काठमान्डु"],
  lalitpur: ["ललितपुर"],
  bhaktapur: ["भक्तपुर"],
  pokhara: ["पोखरा"],
  biratnagar: ["विराटनगर"],
  birgunj: ["वीरगञ्ज"],
  bharatpur: ["भरतपुर"],
  dharan: ["धरान"],
  hetauda: ["हेटौंडा"],
  butwal: ["बुटवल"],
  nepalgunj: ["नेपालगञ्ज"],
  dhangadhi: ["धनगढी"],
  janakpur: ["जनकपुर"],
  itahari: ["इटहरी"],
  kaski: ["कास्की"],
  chitwan: ["चितवन"],
  jhapa: ["झापा"],
  morang: ["मोरङ"],
  sunsari: ["सुनसरी"],
  rupandehi: ["रुपन्देही"],
  palpa: ["पाल्पा"],
  kavre: ["काभ्रे"],
  makwanpur: ["मकवानपुर"],
  wada: ["वडा"],
  ward: ["वडा"],
  no: ["नं.", "नो"],
  nagarpalika: ["नगरपालिका"],
  mahanagarpalika: ["महानगरपालिका"],
  upamahanagarpalika: ["उपमहानगरपालिका"],
  gaupalika: ["गाउँपालिका"],
  gaunpalika: ["गाउँपालिका"],
  jilla: ["जिल्ला"],
  pradesh: ["प्रदेश"],
  karyalaya: ["कार्यालय"],
  adhyaksha: ["अध्यक्ष", "अध्यक्षज्यू"],
  sachib: ["सचिव"],
  adhikrit: ["अधिकृत"],
  prashasan: ["प्रशासन"],
  panjikaran: ["पञ्जिकरण"],
  malpot: ["मालपोत"],
  napi: ["नापी"],
  prahari: ["प्रहरी"],
  adalat: ["अदालत"],

  // Civic procedures & documents
  nivedan: ["निवेदन"],
  nivedak: ["निवेदक"],
  sifaris: ["सिफारिस"],
  pramanit: ["प्रमाणित"],
  pramanpatra: ["प्रमाणपत्र"],
  pratilipi: ["प्रतिलिपि"],
  parichayapatra: ["परिचयपत्र"],
  nagarikta: ["नागरिकता"],
  rahadani: ["राहदानी"],
  passport: ["राहदानी", "पासपोर्ट"],
  rastriya: ["राष्ट्रिय"],
  charitrik: ["चारित्रिक"],
  lalpurja: ["लालपुर्जा"],
  naksa: ["नक्सा"],
  trace: ["ट्रेस"],
  sarjamin: ["सर्जमिन"],
  muchulka: ["मुचुल्का"],
  killa: ["किल्ला"],
  kitta: ["कित्ता"],
  sitt: ["सिट"],
  sheet: ["सिट"],
  kshetrafal: ["क्षेत्रफल"],
  ropani: ["रोपनी"],
  aana: ["आना"],
  paisa: ["पैसा"],
  daam: ["दाम"],
  bigha: ["बिघा"],
  kattha: ["कट्ठा"],
  dhur: ["धुर"],
  purba: ["पूर्व"],
  paschim: ["पश्चिम"],
  uttar: ["उत्तर"],
  dakshin: ["दक्षिण"],
  sandhiyar: ["सँधियार"],
  jagga: ["जग्गा"],
  jaggadhani: ["जग्गाधनी"],
  namsari: ["नामसारी"],
  ghar: ["घर"],
  bato: ["बाटो"],
  pitch: ["पिच"],
  gravel: ["ग्राभेल"],
  pakki: ["पक्की"],
  kachchi: ["कच्ची"],
  fit: ["फिट"],
  fite: ["फिटे"],
  bahal: ["बहाल"],
  bahalwal: ["बहालवाल"],
  ghardhani: ["घरधनी"],
  samjhauta: ["सम्झौता"],
  kotha: ["कोठा"],
  flat: ["फ्ल्याट"],
  talla: ["तल्ला"],
  bhada: ["भाडा"],
  naata: ["नाता"],
  darta: ["दर्ता"],
  janma: ["जन्म"],
  bibaha: ["विवाह"],
  mrityu: ["मृत्यु"],
  basai: ["बसाइँ"],
  sarai: ["सराइ"],
  kar: ["कर"],
  chukta: ["चुक्ता"],
  rajaswa: ["राजस्व"],
  aayakar: ["आयकर"],
  dastur: ["दस्तुर"],
  shulka: ["शुल्क"],
  rasid: ["रसिद"],
  bhauchar: ["भौचर"],
  pan: ["प्यान"],
  arthik: ["आर्थिक"],
  barsa: ["वर्ष"],
  mahina: ["महिना"],
  gate: ["गते"],
  miti: ["मिति"],
  rupiya: ["रुपैयाँ"],
  rakaam: ["रकम"],
  rakam: ["रकम"],
  bank: ["बैंक"],
  karja: ["कर्जा"],
  dhito: ["धितो"],
  visa: ["भिसा"],
  bidesh: ["विदेश"],
  baideshik: ["वैदेशिक"],
  adhyayan: ["अध्ययन"],
  rojgari: ["रोजगारी"],
  harayo: ["हरायो"],
  harayeko: ["हराएको"],
  chyatiyo: ["च्यातियो"],
  chyatiyeko: ["च्यातिएको"],

  // Identity & family terms (generic role words only)
  naam: ["नाम"],
  nam: ["नाम"],
  thar: ["थर"],
  thegana: ["ठेगाना"],
  sthayi: ["स्थायी"],
  asthayi: ["अस्थायी"],
  samparka: ["सम्पर्क"],
  mobile: ["मोबाइल"],
  phone: ["फोन"],
  pesha: ["पेशा"],
  buba: ["बुबा"],
  babu: ["बाबु"],
  aama: ["आमा"],
  baje: ["बाजे"],
  chhora: ["छोरा"],
  chhori: ["छोरी"],
  pati: ["पति"],
  patni: ["पत्नी"],
  shrimati: ["श्रीमती"],
  sadasya: ["सदस्य"],
  pariwar: ["परिवार"],
  gharmuli: ["घरमुली"],
  hakwala: ["हकवाला"],
  mritak: ["मृतक"],
  nidhan: ["निधन"],
  swargiya: ["स्वर्गीय"],
  suchak: ["सूचक"],
  sakshi: ["साक्षी"],
  jiwit: ["जीवित"],
  udaharan: ["उदाहरण"],
  purush: ["पुरुष"],
  mahila: ["महिला"],
  anya: ["अन्य"],
};

// Case-sensitive consonants (capital T/D/N/Sh yield retroflex / ṣa)
const CONSONANTS: [string, string][] = [
  ["ksh", "क्ष"],
  ["chh", "छ"],
  ["Sh", "ष"],
  ["sh", "श"],
  ["kh", "ख"],
  ["gh", "घ"],
  ["ch", "च"],
  ["jh", "झ"],
  ["Th", "ठ"],
  ["Dh", "ढ"],
  ["th", "थ"],
  ["dh", "ध"],
  ["ph", "फ"],
  ["bh", "भ"],
  ["ng", "ङ"],
  ["gy", "ज्ञ"],
  ["tr", "त्र"],
  ["T", "ट"],
  ["D", "ड"],
  ["N", "ण"],
  ["k", "क"],
  ["g", "ग"],
  ["j", "ज"],
  ["t", "त"],
  ["d", "द"],
  ["n", "न"],
  ["p", "प"],
  ["f", "फ"],
  ["b", "ब"],
  ["m", "म"],
  ["y", "य"],
  ["r", "र"],
  ["l", "ल"],
  ["w", "व"],
  ["v", "व"],
  ["s", "स"],
  ["h", "ह"],
  ["x", "छ"],
  ["z", "ज"],
  ["q", "क"],
];

const VOWELS_IND: [string, string][] = [
  ["aa", "आ"],
  ["ee", "ई"],
  ["ii", "ई"],
  ["oo", "ऊ"],
  ["uu", "ऊ"],
  ["ai", "ऐ"],
  ["au", "औ"],
  ["ou", "औ"],
  ["ri", "ऋ"],
  ["A", "आ"],
  ["I", "ई"],
  ["U", "ऊ"],
  ["a", "अ"],
  ["i", "इ"],
  ["u", "उ"],
  ["e", "ए"],
  ["o", "ओ"],
];

const VOWEL_MATRAS: [string, string][] = [
  ["aa", "ा"],
  ["ee", "ी"],
  ["ii", "ी"],
  ["oo", "ू"],
  ["uu", "ू"],
  ["ai", "ै"],
  ["au", "ौ"],
  ["ou", "ौ"],
  ["ri", "ृ"],
  ["A", "ा"],
  ["I", "ी"],
  ["U", "ू"],
  ["a", "ा"],
  ["i", "ि"],
  ["u", "ु"],
  ["e", "े"],
  ["o", "ो"],
];

const DIGITS: Record<string, string> = {
  "0": "०",
  "1": "१",
  "2": "२",
  "3": "३",
  "4": "४",
  "5": "५",
  "6": "६",
  "7": "७",
  "8": "८",
  "9": "९",
};

const NASAL_TRIGGERS = new Set(["k", "g", "c", "j", "t", "d", "T", "D", "p", "b", "s", "S"]);

function matchPrefix(input: string, pos: number, table: [string, string][]) {
  for (const [latin, deva] of table) {
    if (input.startsWith(latin, pos)) {
      return { latin, deva };
    }
  }
  return null;
}

function phoneticConvert(
  raw: string,
  opts: { useAnusvara: boolean; trailingAa: boolean }
): string {
  let out = "";
  let i = 0;

  while (i < raw.length) {
    const ch = raw[i];

    if (ch === "^") {
      out += "ँ";
      i += 1;
      continue;
    }
    if (ch === "*") {
      out += "ं";
      i += 1;
      continue;
    }
    if (DIGITS[ch]) {
      out += DIGITS[ch];
      i += 1;
      continue;
    }

    // Smart nasalization: 'n' directly before stops -> anusvara (ं)
    if (
      opts.useAnusvara &&
      ch === "n" &&
      i > 0 &&
      i + 1 < raw.length &&
      NASAL_TRIGGERS.has(raw[i + 1])
    ) {
      out += "ं";
      i += 1;
      continue;
    }

    const cons = matchPrefix(raw, i, CONSONANTS);
    if (cons) {
      out += cons.deva;
      i += cons.latin.length;

      const matra = matchPrefix(raw, i, VOWEL_MATRAS);
      if (matra) {
        const atWordEnd = i + matra.latin.length === raw.length;
        if (matra.latin === "a") {
          // Single trailing 'a' optionally renders as aa-matra (ा) in alternate candidate
          if (opts.trailingAa && atWordEnd) {
            out += "ा";
          }
        } else {
          out += matra.deva;
        }
        i += matra.latin.length;
      } else if (i < raw.length && matchPrefix(raw, i, CONSONANTS)) {
        out += "्";
      }
      continue;
    }

    const vow = matchPrefix(raw, i, VOWELS_IND);
    if (vow) {
      out += vow.deva;
      i += vow.latin.length;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

export function getNepaliCandidates(word: string, max = 5): string[] {
  if (!word) return [];
  if (/[\u0900-\u097F]/.test(word)) return [word];

  const seen = new Set<string>();
  const candidates: string[] = [];
  const push = (val: string) => {
    if (val && !seen.has(val)) {
      seen.add(val);
      candidates.push(val);
    }
  };

  // Preserve known uppercase acronyms as first choice
  if (ACRONYMS.has(word)) {
    push(word);
  }

  const lower = word.toLowerCase();
  if (LEXICON[lower]) {
    for (const entry of LEXICON[lower]) push(entry);
  }

  // Primary deterministic phonetic form (preserve case for retroflex T/D/N/Sh)
  const primary = phoneticConvert(word, { useAnusvara: false, trailingAa: false });
  push(primary);

  // Variant with trailing aa-matra (e.g., kotha -> कोठा, bata -> बाटा)
  if (/[a-zA-Z]a$/.test(word) && !/aa$/i.test(word)) {
    push(phoneticConvert(word, { useAnusvara: false, trailingAa: true }));
  }

  // Variant with anusvara nasalization (e.g., sambandh -> संबन्ध)
  if (word.includes("n")) {
    push(phoneticConvert(word, { useAnusvara: true, trailingAa: false }));
  }

  // Reserve last slot for original Latin word so English loanwords are 1 click away
  const trimmed = candidates.slice(0, Math.max(1, max - 1));
  if (!trimmed.includes(word)) {
    trimmed.push(word);
  }
  return trimmed;
}

export function transliterateWord(word: string): string {
  if (!word || /[\u0900-\u097F]/.test(word)) return word;
  if (ACRONYMS.has(word)) return word;
  return getNepaliCandidates(word)[0] ?? word;
}

export function romanToNepali(text: string): string {
  return text.replace(/[A-Za-z^*]+/g, (token) => {
    if (ACRONYMS.has(token)) return token;
    return transliterateWord(token);
  });
}

// Converts only the completed word right before the trailing space (for live typing)
export function transliterateOnSpace(text: string): string {
  return text.replace(/([A-Za-z^*]+)(\s+)$/g, (_m, word: string, space: string) => {
    return transliterateWord(word) + space;
  });
}

export function extractTrailingRomanWord(text: string): string {
  const match = /([A-Za-z^*]+)$/.exec(text);
  return match ? match[1] : "";
}

export function replaceTrailingWord(text: string, replacement: string): string {
  return text.replace(/([A-Za-z^*]+)$/, `${replacement} `);
}
