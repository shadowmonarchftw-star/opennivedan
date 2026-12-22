# OpenNivedan (ओपन निवेदन)

**Live:** [https://opennivedan.vercel.app](https://opennivedan.vercel.app)

**An open-source, 100% static toolkit for every official Nepali form, letter, checklist, and agreement — Ward, Malpot, Citizenship/DAO, Tax/PAN, Legal Deeds, Banks, Schools/Colleges, and Jobs.**

## Key Features

- **21 Ready-to-Print Templates Across 7 Categories:** Covers government offices, schools/colleges, jobs, and bilateral legal agreements.
- **Universal Custom Letter Builder (`/custom`):** Write *any* formal Nepali letter (electricity meter, water supply, ward complaint, committee letter, etc.) with authentic A4 formatting, PDF print, `.docx`/`.txt` export, and WhatsApp share.
- **Defaults to नेपाली with Instant `EN` Toggle:** Self-hosted `Newsreader` (editorial display serif), `Plus Jakarta Sans`, and `Noto Sans Devanagari` fonts.
- **Lokta Paper & Himalayan Night Themes:** Nepal National Flag Simrik Crimson (`#DC143C`), Royal Blue (`#003893`), and crisp white with persistent Light/Dark mode.
- **Offline Roman → नेपाली Phonetic IME:** Zero-dependency multi-candidate transliterator with live clickable suggestions, retroflex casing (`T/D/N/Sh`), and English acronym pass-through.
- **Interactive B.S. Calendar Picker & `/tools` Converter:** Bidirectional B.S. ↔ A.D. converter (`२०७७–२०८७`) + offline Roman→नेपाली scratchpad.
- **1-Tap WhatsApp Share, `#draft=` Links & QR to Phone:** Fill a form on your phone or abroad and send it directly to parents or a print shop with zero backend storage.
- **Installable Offline-First PWA:** Service Worker (`public/sw.js`) precaches all 21 templates, `/custom`, `/tools`, and the JS, CSS, and fonts they need.
- **Zero-PII Automated CI:** GitHub Actions runs `npm run check`, `npm run lint`, and `npm run build` on every Pull Request, including automated checks blocking realistic phone/citizenship numbers in templates.

## Included Templates (21)

| Category | Templates |
| --- | --- |
| **Wada / Ward** | `naata-pramanit`, `basai-sarai-sifaris`, `bibaha-darta`, `janma-darta`, `mrityu-darta`, `aaya-srot-pramanit` |
| **Land / Malpot** | `char-killa-pramanit`, `ghar-bato-pramanit`, `jagga-namsari` |
| **Citizenship / DAO** | `lost-citizenship-copy`, `police-clearance-report`, `national-id-epassport` |
| **Tax / PAN** | `personal-pan-registration`, `kar-chukta-pramanpatra` |
| **Legal / Agreements** | `ghar-bahal-samjhauta`, `manjurinama`, `sawari-kharid-bikri` |
| **School / College** | `school-leave-application`, `character-transfer-certificate` |
| **Job / Office** | `jagir-aavedan`, `rajinama-patra` |

## Local Development & Verification

```bash
npm install
npm run dev      # Dev server on localhost:3000
npm run check    # Validate all 21 templates, PII guard & unit tests
npm run lint     # ESLint
npm run build    # Static export to ./out
```

## Contributing

Add or update any template by editing a single Markdown file in [`content/procedures/`](./content/procedures/) — see [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE)
