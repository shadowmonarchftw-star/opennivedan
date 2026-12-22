import {
  AlignmentType,
  BorderStyle,
  Document,
  HeightRule,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  UnderlineType,
  VerticalAlign,
  WidthType,
} from "docx";
import { toNepaliDigits } from "./bs-date";
import {
  buildFieldLabelsMap,
  getRepeaterValue,
  getStringValue,
  renderPlainTextDocument,
  splitParagraphs,
  substituteTemplate,
} from "./template-engine";
import { isAgreementConfig, type FormValues, type Procedure } from "./types";

const DEVANAGARI_FONT = "Noto Sans Devanagari";

const THIN_BORDER = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: "444444",
};

const NO_BORDER = {
  style: BorderStyle.NONE,
  size: 0,
  color: "FFFFFF",
};

function makeRun(
  text: string,
  options?: { bold?: boolean; underline?: boolean; size?: number; color?: string }
): TextRun {
  return new TextRun({
    text,
    font: DEVANAGARI_FONT,
    size: options?.size ?? 23, // 11.5pt
    bold: options?.bold ?? false,
    color: options?.color ?? "111111",
    underline: options?.underline ? { type: UnderlineType.SINGLE } : undefined,
  });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

const allSides = (border: typeof THIN_BORDER | typeof NO_BORDER) => ({
  top: border,
  right: border,
  bottom: border,
  left: border,
});

function makeThumbprints(widthPercent = 42): (Paragraph | Table)[] {
  const box = (label: string) =>
    new TableCell({
      borders: allSides(THIN_BORDER),
      margins: { top: 80, bottom: 80, left: 80, right: 80 },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 420 },
          children: [makeRun(label, { size: 19, bold: true })],
        }),
      ],
    });
  return [
    new Paragraph({
      keepNext: true,
      spacing: { before: 240, after: 80 },
      children: [makeRun("औंठाको छाप:", { bold: true, size: 20 })],
    }),
    new Table({
      width: { size: widthPercent, type: WidthType.PERCENTAGE },
      rows: [new TableRow({ children: [box("दायाँ"), box("बायाँ")] })],
    }),
  ];
}

// Recipient block on the left with an empty PP-size photo box on the right
function makeRecipientWithPhoto(recipient: Paragraph[]): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    columnWidths: [8106, 1400],
    borders: {
      ...allSides(NO_BORDER),
      insideHorizontal: NO_BORDER,
      insideVertical: NO_BORDER,
    },
    rows: [
      new TableRow({
        height: { value: 1700, rule: HeightRule.ATLEAST },
        children: [
          new TableCell({
            width: { size: 8106, type: WidthType.DXA },
            borders: allSides(NO_BORDER),
            children: recipient,
          }),
          new TableCell({
            width: { size: 1400, type: WidthType.DXA },
            borders: allSides(THIN_BORDER),
            verticalAlign: VerticalAlign.CENTER,
            children: ["फोटो", "(PP Size)"].map(
              (text) =>
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [makeRun(text, { size: 18 })],
                })
            ),
          }),
        ],
      }),
    ],
  });
}

export interface ExportDocOptions {
  convertDigits: boolean;
  customBody?: string;
  showPhotoBox?: boolean;
  showThumbprints?: boolean;
}

export function downloadNivedanTxt(
  procedure: Procedure,
  values: FormValues,
  options: ExportDocOptions
): void {
  const text = renderPlainTextDocument(procedure, values, options);
  // Prepend UTF-8 BOM so Windows Notepad & MS Word detect Unicode Devanagari correctly
  const blob = new Blob(["\uFEFF" + text], {
    type: "text/plain;charset=utf-8",
  });
  triggerBlobDownload(blob, `${procedure.slug}.txt`);
}

export async function downloadNivedanDocx(
  procedure: Procedure,
  values: FormValues,
  options: ExportDocOptions
): Promise<void> {
  const fieldLabels = buildFieldLabelsMap(procedure);
  const sub = (tpl: string) =>
    substituteTemplate(tpl, values, {
      convertDigits: options.convertDigits,
      missingMode: "dots",
      fieldLabels,
    });

  const rawBody = options.customBody?.trim()
    ? options.customBody
    : procedure.bodyTemplate;
  const bodySource =
    !options.customBody?.trim() &&
    rawBody.trim() === "{{body_text}}" &&
    typeof values.body_text === "string" &&
    values.body_text.trim()
      ? values.body_text
      : rawBody;
  const paragraphs = splitParagraphs(bodySource).map(sub);

  const children: (Paragraph | Table)[] = [];

  if (isAgreementConfig(procedure.layout, procedure.nivedan)) {
    const cfg = procedure.nivedan;
    const dateVal = getStringValue(values, cfg.dateField);
    const formattedDate = dateVal
      ? options.convertDigits
        ? toNepaliDigits(dateVal)
        : dateVal
      : "....................";

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [makeRun(cfg.title, { bold: true, underline: true, size: 30 })],
      }),
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { after: 280 },
        children: [makeRun(`मिति: ${formattedDate}`, { bold: true })],
      })
    );

    for (const para of paragraphs) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.BOTH,
          spacing: { after: 200, line: 340 },
          children: [makeRun(para)],
        })
      );
    }

    // Two-column party signatures table (borderless)
    const makePartyCell = (title: string, lines: string[]) =>
      new TableCell({
        width: { size: 50, type: WidthType.PERCENTAGE },
        borders: {
          top: NO_BORDER,
          right: NO_BORDER,
          bottom: NO_BORDER,
          left: NO_BORDER,
        },
        margins: { top: 200, bottom: 120, left: 80, right: 120 },
        children: [
          new Paragraph({
            spacing: { after: 80 },
            children: [makeRun(title, { bold: true, underline: true })],
          }),
          new Paragraph({
            spacing: { after: 180 },
            children: [makeRun("हस्ताक्षर: ............................")],
          }),
          ...lines.map(
            (line) =>
              new Paragraph({
                spacing: { after: 60 },
                children: [makeRun(sub(line), { size: 21 })],
              })
          ),
          // Word requires a paragraph after a table that ends a cell
          ...(options.showThumbprints
            ? [...makeThumbprints(70), new Paragraph({ children: [] })]
            : []),
        ],
      });

    children.push(
      new Paragraph({ spacing: { before: 240, after: 0 }, children: [] }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              makePartyCell(cfg.partyOneTitle, cfg.partyOneLines),
              makePartyCell(cfg.partyTwoTitle, cfg.partyTwoLines),
            ],
          }),
        ],
      }),
      new Paragraph({
        spacing: { before: 280, after: 120 },
        children: [makeRun(cfg.witnessLabel, { bold: true, underline: true })],
      })
    );

    const witnessCount = cfg.witnessCount ?? 2;
    for (let i = 1; i <= witnessCount; i++) {
      const sn = options.convertDigits ? toNepaliDigits(i) : String(i);
      children.push(
        new Paragraph({
          spacing: { after: 140 },
          children: [
            makeRun(
              `${sn}. नाम: ..........................   ठेगाना: ..........................   हस्ताक्षर: ................`
            ),
          ],
        })
      );
    }
  } else {
    const cfg = procedure.nivedan;
    const dateVal = getStringValue(values, cfg.dateField);
    const formattedDate = dateVal
      ? options.convertDigits
        ? toNepaliDigits(dateVal)
        : dateVal
      : "....................";

    children.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { after: 280 },
        children: [makeRun(`मिति: ${formattedDate}`, { bold: true })],
      })
    );

    const recipient = cfg.recipientLines.map(
      (line, idx) =>
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { after: idx === cfg.recipientLines.length - 1 ? 260 : 40 },
          children: [makeRun(sub(line), { bold: idx === 0 })],
        })
    );
    if (options.showPhotoBox) children.push(makeRecipientWithPhoto(recipient));
    else children.push(...recipient);

    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 80, after: 280 },
        children: [
          makeRun("विषय: ", { bold: true }),
          makeRun(sub(cfg.subject), { bold: true, underline: true }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { after: 160 },
        children: [makeRun(sub(cfg.salutation), { bold: true })],
      })
    );

    for (const para of paragraphs) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.BOTH,
          indent: { firstLine: 560 },
          spacing: { after: 200, line: 340 },
          children: [makeRun(para)],
        })
      );
    }

    if (cfg.tapasilType === "key-value" && cfg.tapasilRows?.length) {
      children.push(
        new Paragraph({
          spacing: { before: 160, after: 100 },
          children: [
            makeRun(cfg.tapasilTitle ?? "तपसिल", { bold: true, underline: true }),
          ],
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: cfg.tapasilRows.map(
            (row) =>
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 36, type: WidthType.PERCENTAGE },
                    borders: {
                      top: THIN_BORDER,
                      right: THIN_BORDER,
                      bottom: THIN_BORDER,
                      left: THIN_BORDER,
                    },
                    margins: { top: 80, bottom: 80, left: 120, right: 120 },
                    children: [
                      new Paragraph({
                        children: [makeRun(row.label, { bold: true, size: 21 })],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 64, type: WidthType.PERCENTAGE },
                    borders: {
                      top: THIN_BORDER,
                      right: THIN_BORDER,
                      bottom: THIN_BORDER,
                      left: THIN_BORDER,
                    },
                    margins: { top: 80, bottom: 80, left: 120, right: 120 },
                    children: [
                      new Paragraph({
                        children: [makeRun(sub(row.value), { size: 21 })],
                      }),
                    ],
                  }),
                ],
              })
          ),
        })
      );
    }

    if (cfg.tapasilType === "table" && cfg.tapasilRepeaterField) {
      const fieldDef = procedure.fields.find(
        (f) => f.name === cfg.tapasilRepeaterField
      );
      const cols = fieldDef?.columns ?? [];
      const rows = getRepeaterValue(values, cfg.tapasilRepeaterField);

      children.push(
        new Paragraph({
          spacing: { before: 160, after: 100 },
          children: [
            makeRun(cfg.tapasilTitle ?? "तपसिल", { bold: true, underline: true }),
          ],
        })
      );

      const headerRow = new TableRow({
        children: [
          new TableCell({
            width: { size: 10, type: WidthType.PERCENTAGE },
            borders: {
              top: THIN_BORDER,
              right: THIN_BORDER,
              bottom: THIN_BORDER,
              left: THIN_BORDER,
            },
            margins: { top: 80, bottom: 80, left: 80, right: 80 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [makeRun("क्र.सं.", { bold: true, size: 20 })],
              }),
            ],
          }),
          ...cols.map(
            (col) =>
              new TableCell({
                borders: {
                  top: THIN_BORDER,
                  right: THIN_BORDER,
                  bottom: THIN_BORDER,
                  left: THIN_BORDER,
                },
                margins: { top: 80, bottom: 80, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [makeRun(col.label.ne, { bold: true, size: 20 })],
                  }),
                ],
              })
          ),
        ],
      });

      const bodyRows = rows.map((row, idx) => {
        const sn = options.convertDigits ? toNepaliDigits(idx + 1) : String(idx + 1);
        return new TableRow({
          children: [
            new TableCell({
              borders: {
                top: THIN_BORDER,
                right: THIN_BORDER,
                bottom: THIN_BORDER,
                left: THIN_BORDER,
              },
              margins: { top: 80, bottom: 80, left: 80, right: 80 },
              children: [
                new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [makeRun(sn, { size: 20 })],
                }),
              ],
            }),
            ...cols.map((col) => {
              const rawVal = (row[col.key] ?? "").trim();
              const disp = rawVal
                ? options.convertDigits
                  ? toNepaliDigits(rawVal)
                  : rawVal
                : "........";
              return new TableCell({
                borders: {
                  top: THIN_BORDER,
                  right: THIN_BORDER,
                  bottom: THIN_BORDER,
                  left: THIN_BORDER,
                },
                margins: { top: 80, bottom: 80, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [makeRun(disp, { size: 20 })],
                  }),
                ],
              });
            }),
          ],
        });
      });

      children.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [headerRow, ...bodyRows],
        })
      );
    }

    if (cfg.attachments?.length) {
      children.push(
        new Paragraph({
          keepNext: true,
          spacing: { before: 240, after: 80 },
          children: [makeRun("संलग्न कागजातहरू:", { bold: true, underline: true, size: 21 })],
        })
      );
      cfg.attachments.forEach((item, idx) => {
        const sn = options.convertDigits ? toNepaliDigits(idx + 1) : String(idx + 1);
        children.push(
          new Paragraph({
            keepNext: true,
            spacing: { after: 40 },
            children: [makeRun(`${sn}. ${item}`, { size: 20 })],
          })
        );
      });
    }

    children.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        keepNext: true,
        spacing: { before: 340, after: 440 },
        children: [makeRun(sub(cfg.closingLabel), { bold: true })],
      }),
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        keepNext: true,
        spacing: { after: 60 },
        children: [makeRun("............................")],
      })
    );

    for (const line of cfg.applicantSignatureLines) {
      children.push(
        new Paragraph({
          keepLines: true,
          keepNext: line !== cfg.applicantSignatureLines.at(-1),
          alignment: AlignmentType.RIGHT,
          spacing: { after: 40 },
          children: [makeRun(sub(line), { size: 21 })],
        })
      );
    }

    if (options.showThumbprints) children.push(...makeThumbprints());
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906, // A4 width in twips
              height: 16838, // A4 height in twips
            },
            margin: {
              top: 1200,
              right: 1200,
              bottom: 1200,
              left: 1200,
            },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerBlobDownload(blob, `${procedure.slug}.docx`);
}
