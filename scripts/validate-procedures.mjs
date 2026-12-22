import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import vm from "node:vm";
import matter from "gray-matter";
import ts from "typescript";

const VALID_CATEGORIES = new Set([
  "ward",
  "land",
  "citizenship",
  "tax",
  "rent",
  "education",
  "employment",
]);
const VALID_LAYOUTS = new Set(["nivedan", "agreement"]);
const VALID_SERVICE_MODES = new Set(["nivedan", "online_portal", "anusuchi"]);
const PROCEDURES_DIR = path.join(process.cwd(), "content", "procedures");

function checkLocalized(obj, label, file) {
  assert.ok(
    obj && typeof obj.en === "string" && obj.en.trim() && typeof obj.ne === "string" && obj.ne.trim(),
    `${file}: ${label} must include non-empty en & ne strings`
  );
}

// 1. Validate all procedure Markdown files
const files = fs
  .readdirSync(PROCEDURES_DIR)
  .filter((f) => f.endsWith(".md"))
  .sort();

assert.ok(files.length > 0, "No procedure markdown files found");

const serviceWorker = fs.readFileSync(path.join(process.cwd(), "public", "sw.js"), "utf8");

for (const file of files) {
  const fullPath = path.join(PROCEDURES_DIR, file);
  const raw = fs.readFileSync(fullPath, "utf8");

  // Automated PII guard: block realistic mobile numbers or citizenship numbers in templates
  assert.ok(!/98\d{8}/.test(raw) && !/९८[०-९]{8}/.test(raw), `${file}: contains realistic phone number`);
  assert.ok(
    !/[१-९][०-९]-[०-९]{2}-[०-९]{2}-[०-९]{5}/.test(raw),
    `${file}: contains realistic citizenship number`
  );

  const { data, content } = matter(raw);
  const expectedSlug = file.replace(/\.md$/, "");

  assert.equal(data.slug, expectedSlug, `${file}: slug must match filename (${expectedSlug})`);
  assert.ok(VALID_CATEGORIES.has(data.category), `${file}: invalid category "${data.category}"`);
  assert.ok(VALID_LAYOUTS.has(data.layout), `${file}: invalid layout "${data.layout}"`);
  if (data.serviceMode !== undefined) {
    assert.ok(
      VALID_SERVICE_MODES.has(data.serviceMode),
      `${file}: invalid serviceMode "${data.serviceMode}"`
    );
  }
  assert.match(
    String(data.lastVerified),
    /^(\d{4}-\d{2}-\d{2})?$/,
    `${file}: lastVerified must be YYYY-MM-DD, or "" if unverified`
  );
  assert.ok(
    serviceWorker.includes(`"/procedure/${data.slug}"`),
    `${file}: add "/procedure/${data.slug}" to PRECACHE_URLS in public/sw.js`
  );

  checkLocalized(data.title, "title", file);
  checkLocalized(data.summary, "summary", file);
  checkLocalized(data.office, "office", file);
  checkLocalized(data.estimatedTime, "estimatedTime", file);
  checkLocalized(data.officialFee, "officialFee", file);
  if (data.officialPortal) {
    checkLocalized(data.officialPortal.label, "officialPortal.label", file);
    assert.match(String(data.officialPortal.url), /^https:\/\//, `${file}: officialPortal.url must use https://`);
  }

  assert.ok(Array.isArray(data.documents) && data.documents.length > 0, `${file}: documents[] required`);
  assert.ok(Array.isArray(data.steps) && data.steps.length > 0, `${file}: steps[] required`);
  assert.ok(Array.isArray(data.fields) && data.fields.length > 0, `${file}: fields[] required`);
  assert.ok(content.trim().length > 0, `${file}: body template markdown cannot be empty`);

  const sample = {};
  for (const field of data.fields) {
    assert.ok(field.name, `${file}: field missing name`);
    checkLocalized(field.label, `fields.${field.name}.label`, file);
    sample[field.name] = field.sampleValue;
  }

  const checkTokens = (text, ctx) => {
    for (const match of String(text).matchAll(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g)) {
      const key = match[1];
      assert.ok(
        typeof sample[key] === "string" && sample[key].trim().length > 0,
        `${file}: unresolved token {{${key}}} in ${ctx}`
      );
    }
  };

  checkTokens(content, "bodyTemplate");
  if (data.layout === "nivedan") {
    assert.ok(data.nivedan?.subject, `${file}: nivedan.subject required`);
    checkTokens(data.nivedan.subject, "nivedan.subject");
    if (data.nivedan.closingLabel) checkTokens(data.nivedan.closingLabel, "nivedan.closingLabel");
    for (const line of data.nivedan.recipientLines ?? []) checkTokens(line, "recipientLines");
    for (const line of data.nivedan.applicantSignatureLines ?? []) checkTokens(line, "applicantSignatureLines");
    for (const row of data.nivedan.tapasilRows ?? []) checkTokens(row.value, `tapasilRow:${row.label}`);
  } else {
    assert.ok(data.nivedan?.partyOneTitle && data.nivedan?.partyTwoTitle, `${file}: agreement party titles required`);
    for (const line of data.nivedan.partyOneLines ?? []) checkTokens(line, "partyOneLines");
    for (const line of data.nivedan.partyTwoLines ?? []) checkTokens(line, "partyTwoLines");
  }
}

console.log(`✓ Validated ${files.length} procedure templates (0 unresolved tokens)`);

// Helper to import TypeScript lib files directly in Node (supports npm deps via CJS require)
function loadTsCjs(relPath) {
  const fullPath = path.join(process.cwd(), relPath);
  const src = fs.readFileSync(fullPath, "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const mod = { exports: {} };
  const req = createRequire(fullPath);
  const fn = vm.runInThisContext(
    `(function(require, module, exports) { ${transpiled}\n})`,
    { filename: fullPath }
  );
  fn(req, mod, mod.exports);
  return mod.exports;
}

async function loadTs(relPath) {
  const src = fs.readFileSync(path.join(process.cwd(), relPath), "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(transpiled).toString("base64"));
}

// 2. Unit tests for bs-date.ts (full BS 2000–2090)
const bs = loadTsCjs("src/lib/bs-date.ts");
assert.equal(bs.BS_YEARS[0], 2000);
assert.equal(bs.BS_YEARS[bs.BS_YEARS.length - 1], 2090);
assert.equal(bs.formatBSDate(bs.adToBS(new Date(1943, 3, 14)), false), "2000/01/01");
assert.equal(bs.formatBSDate(bs.adToBS(new Date(1993, 3, 13)), false), "2050/01/01");
assert.equal(bs.formatBSDate(bs.adToBS(new Date(2020, 3, 13)), false), "2077/01/01");
assert.equal(bs.formatBSDate(bs.adToBS(new Date(2026, 11, 22)), true), "२०८३/०९/०७");
assert.deepEqual(bs.parseBSDate("२०८३/०९/०७"), { year: 2083, month: 9, day: 7 });
assert.equal(bs.getDaysInBSMonth(2083, 3), 32);
assert.equal(bs.formatADDate(bs.bsToAD(2000, 1, 1)), "1943-04-14");
assert.equal(bs.formatADDate(bs.bsToAD(2050, 1, 1)), "1993-04-13");
assert.equal(bs.formatADDate(bs.bsToAD(2077, 1, 1)), "2020-04-13");
assert.equal(bs.formatADDate(bs.bsToAD(2083, 9, 7)), "2026-12-22");
assert.equal(bs.bsToAD(1999, 1, 1), null);
assert.equal(bs.bsToAD(2091, 1, 1), null);
assert.equal(bs.bsToAD(2083, 13, 1), null);
assert.equal(bs.bsToAD(2083, 9, 32), null);
assert.equal(bs.toNepaliDigits("2083-09-07"), "२०८३-०९-०७");
assert.equal(bs.fromNepaliDigits("२०८३-०९-०७"), "2083-09-07");
console.log("✓ bs-date.ts unit tests passed (full BS 2000–2090 AD↔BS verified)");

// 3. Unit tests for multi-candidate roman-nepali.ts IME
const roman = await loadTs("src/lib/roman-nepali.ts");
assert.equal(roman.romanToNepali("malai wada bata char killa pramanit nikalnu cha"), "मलाई वडा बाट चार किल्ला प्रमाणित निकाल्नु छ");
assert.equal(roman.romanToNepali("kathmandu mahanagarpalika"), "काठमाडौं महानगरपालिका");
assert.equal(roman.romanToNepali("chahiyo"), "चाहियो");
assert.equal(roman.romanToNepali("PAN"), "PAN");
assert.equal(roman.transliterateWord("Ta"), "ट");
const paniCands = roman.getNepaliCandidates("pani");
assert.ok(paniCands.includes("पनि") && paniCands.includes("पानी") && paniCands.includes("pani"));
console.log("✓ roman-nepali.ts IME tests passed");

// 4. Unit tests for share-draft.ts round-trip with Devanagari Unicode
const share = await loadTs("src/lib/share-draft.ts");
const sampleDraft = {
  applicant_name: "निवेदकको नाम (उदाहरण)",
  ward_no: "१०",
  purpose: "बैंक कर्जा प्रयोजन",
};
const hash = share.encodeDraftHash(sampleDraft, { showPhotoBox: true, showThumbprints: true });
assert.ok(hash.startsWith("#draft="));
const decoded = share.decodeDraftHash(hash);
assert.deepEqual(decoded, {
  values: sampleDraft,
  showPhotoBox: true,
  showThumbprints: true,
});
assert.equal(
  share.decodeDraftHash(share.encodeDraftHash(sampleDraft, { customBody: "व्यहोरा" })).customBody,
  "व्यहोरा"
);
assert.equal(share.decodeDraftHash("#draft=invalid!!!"), null);
console.log("✓ share-draft.ts unit tests passed");
