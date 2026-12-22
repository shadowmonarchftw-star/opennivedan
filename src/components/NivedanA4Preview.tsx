"use client";

import { toNepaliDigits } from "@/lib/bs-date";
import {
  buildFieldLabelsMap,
  getRepeaterValue,
  getStringValue,
  parseTemplateSegments,
  splitParagraphs,
} from "@/lib/template-engine";
import { isAgreementConfig, type FormValues, type Procedure } from "@/lib/types";

interface NivedanA4PreviewProps {
  procedure: Procedure;
  values: FormValues;
  convertDigits: boolean;
  customBody: string | null;
  showPhotoBox?: boolean;
  showThumbprints?: boolean;
  onFocusField?: (fieldName: string) => void;
}

function InterpolatedText({
  template,
  values,
  convertDigits,
  fieldLabels,
  onFocusField,
}: {
  template: string;
  values: FormValues;
  convertDigits: boolean;
  fieldLabels: Record<string, string>;
  onFocusField?: (fieldName: string) => void;
}) {
  const segments = parseTemplateSegments(template, values, {
    convertDigits,
    fieldLabels,
  });

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === "text") {
          return <span key={idx}>{seg.value}</span>;
        }
        return (
          <span key={idx}>
            <button
              type="button"
              onClick={() => onFocusField?.(seg.field)}
              title={`Click to fill: ${seg.label}`}
              className="placeholder-token"
            >
              [{seg.label}]
            </button>
            <span className="print-only-dots">....................</span>
          </span>
        );
      })}
    </>
  );
}

function ThumbprintGrid() {
  return (
    <div className="print-avoid-break inline-flex flex-col items-start gap-1 text-[11.5px]">
      <span className="font-semibold text-neutral-800">औंठाको छाप:</span>
      <div className="flex gap-2">
        <div className="flex h-[74px] w-[62px] flex-col items-center justify-between border border-neutral-800 px-1 py-1">
          <span className="font-semibold">दायाँ</span>
          <span className="text-[10px] text-neutral-400">Right</span>
        </div>
        <div className="flex h-[74px] w-[62px] flex-col items-center justify-between border border-neutral-800 px-1 py-1">
          <span className="font-semibold">बायाँ</span>
          <span className="text-[10px] text-neutral-400">Left</span>
        </div>
      </div>
    </div>
  );
}

function PhotoFrame() {
  return (
    <div className="flex h-[112px] w-[92px] flex-col items-center justify-center border border-dashed border-neutral-700 bg-neutral-50/70 text-center text-[11px] leading-tight text-neutral-600">
      <span className="font-semibold text-neutral-800">फोटो</span>
      <span className="mt-1 text-[10px]">(PP Size)</span>
    </div>
  );
}

export function NivedanA4Preview({
  procedure,
  values,
  convertDigits,
  customBody,
  showPhotoBox = false,
  showThumbprints = false,
  onFocusField,
}: NivedanA4PreviewProps) {
  const fieldLabels = buildFieldLabelsMap(procedure);
  const rawBody = customBody?.trim() ? customBody : procedure.bodyTemplate;
  const resolvedBody =
    !customBody?.trim() &&
    rawBody.trim() === "{{body_text}}" &&
    typeof values.body_text === "string" &&
    values.body_text.trim()
      ? values.body_text
      : rawBody;
  const paragraphs = splitParagraphs(resolvedBody);

  const fmtDigit = (n: string | number) =>
    convertDigits ? toNepaliDigits(n) : String(n);

  if (isAgreementConfig(procedure.layout, procedure.nivedan)) {
    const cfg = procedure.nivedan;
    const dateVal = getStringValue(values, cfg.dateField);

    return (
      <article
        id="nivedan-print-area"
        lang="ne"
        className="a4-sheet mx-auto w-full max-w-[210mm] px-8 py-10 sm:px-12 sm:py-12"
      >
        <div className="text-center">
          <h2 className="inline-block border-b-2 border-neutral-900 pb-0.5 text-xl font-bold tracking-wide text-neutral-950">
            {cfg.title}
          </h2>
        </div>

        <div className="mt-5 text-right font-semibold">
          <span>मिति: </span>
          {dateVal ? (
            <span>{fmtDigit(dateVal)}</span>
          ) : (
            <span>
              <button
                type="button"
                onClick={() => onFocusField?.(cfg.dateField)}
                className="placeholder-token"
              >
                [मिति]
              </button>
              <span className="print-only-dots">....................</span>
            </span>
          )}
        </div>

        <div className="mt-6 space-y-4 text-justify">
          {paragraphs.map((para, idx) => (
            <p key={idx} className={idx === 0 ? "indent-8" : ""}>
              <InterpolatedText
                template={para}
                values={values}
                convertDigits={convertDigits}
                fieldLabels={fieldLabels}
                onFocusField={onFocusField}
              />
            </p>
          ))}
        </div>

        {/* Two-column First Party / Second Party signature blocks */}
        <div className="print-avoid-break mt-12 grid grid-cols-2 gap-8 pt-4 text-[13px]">
          <div className="space-y-1.5">
            <h3 className="font-bold underline underline-offset-4">
              {cfg.partyOneTitle}
            </h3>
            <p className="pt-8 text-neutral-700">
              हस्ताक्षर: ..........................
            </p>
            <div className="space-y-0.5 pt-1">
              {cfg.partyOneLines.map((line, idx) => (
                <p key={idx}>
                  <InterpolatedText
                    template={line}
                    values={values}
                    convertDigits={convertDigits}
                    fieldLabels={fieldLabels}
                    onFocusField={onFocusField}
                  />
                </p>
              ))}
            </div>
            {showThumbprints && (
              <div className="pt-3">
                <ThumbprintGrid />
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold underline underline-offset-4">
              {cfg.partyTwoTitle}
            </h3>
            <p className="pt-8 text-neutral-700">
              हस्ताक्षर: ..........................
            </p>
            <div className="space-y-0.5 pt-1">
              {cfg.partyTwoLines.map((line, idx) => (
                <p key={idx}>
                  <InterpolatedText
                    template={line}
                    values={values}
                    convertDigits={convertDigits}
                    fieldLabels={fieldLabels}
                    onFocusField={onFocusField}
                  />
                </p>
              ))}
            </div>
            {showThumbprints && (
              <div className="pt-3">
                <ThumbprintGrid />
              </div>
            )}
          </div>
        </div>

        {/* Witnesses */}
        <div className="print-avoid-break mt-10 border-t border-neutral-300 pt-5 text-[13px]">
          <h3 className="font-bold underline underline-offset-4">
            {cfg.witnessLabel}
          </h3>
          <div className="mt-4 space-y-5">
            {Array.from({ length: cfg.witnessCount ?? 2 }).map((_, i) => (
              <div key={i} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <p>{fmtDigit(i + 1)}. नाम: ........................</p>
                <p>ठेगाना: ........................</p>
                <p>हस्ताक्षर: ...................</p>
              </div>
            ))}
          </div>
        </div>
      </article>
    );
  }

  // Standard Official Nepali Nivedan layout
  const cfg = procedure.nivedan;
  const dateVal = getStringValue(values, cfg.dateField);

  return (
    <article
      id="nivedan-print-area"
      lang="ne"
      className="a4-sheet mx-auto w-full max-w-[210mm] px-8 py-10 sm:px-12 sm:py-12"
    >
      {/* Top Right Date */}
      <div className="text-right font-semibold">
        <span>मिति: </span>
        {dateVal ? (
          <span>{fmtDigit(dateVal)}</span>
        ) : (
          <span>
            <button
              type="button"
              onClick={() => onFocusField?.(cfg.dateField)}
              className="placeholder-token"
            >
              [मिति]
            </button>
            <span className="print-only-dots">....................</span>
          </span>
        )}
      </div>

      {/* Top Left Recipient Block + Optional Photo Box */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="mt-1 space-y-0.5 text-left">
          {cfg.recipientLines.map((line, idx) => (
            <p key={idx} className={idx === 0 ? "font-bold" : "font-medium"}>
              <InterpolatedText
                template={line}
                values={values}
                convertDigits={convertDigits}
                fieldLabels={fieldLabels}
                onFocusField={onFocusField}
              />
            </p>
          ))}
        </div>

        {showPhotoBox && (
          <div className="shrink-0">
            <PhotoFrame />
          </div>
        )}
      </div>

      {/* Centered Underlined Subject */}
      <div className="mt-8 text-center">
        <span className="font-bold">विषय: </span>
        <span className="border-b-[1.5px] border-neutral-900 pb-0.5 font-bold">
          <InterpolatedText
            template={cfg.subject}
            values={values}
            convertDigits={convertDigits}
            fieldLabels={fieldLabels}
            onFocusField={onFocusField}
          />
        </span>
      </div>

      {/* Salutation */}
      <p className="mt-7 font-semibold">
        <InterpolatedText
          template={cfg.salutation}
          values={values}
          convertDigits={convertDigits}
          fieldLabels={fieldLabels}
          onFocusField={onFocusField}
        />
      </p>

      {/* Formal Body */}
      <div className="mt-3 space-y-4 text-justify">
        {paragraphs.map((para, idx) => (
          <p key={idx} className="indent-10">
            <InterpolatedText
              template={para}
              values={values}
              convertDigits={convertDigits}
              fieldLabels={fieldLabels}
              onFocusField={onFocusField}
            />
          </p>
        ))}
      </div>

      {/* Tapasil Key-Value Table */}
      {cfg.tapasilType === "key-value" && cfg.tapasilRows?.length ? (
        <div className="print-avoid-break mt-7">
          <h3 className="mb-2 font-bold underline underline-offset-4">
            {cfg.tapasilTitle ?? "तपसिल"}
          </h3>
          <table className="w-full border-collapse border border-neutral-700 text-[13px]">
            <tbody>
              {cfg.tapasilRows.map((row, idx) => (
                <tr key={idx}>
                  <th className="w-[38%] border border-neutral-700 bg-neutral-50 px-3 py-1.5 text-left font-semibold align-top">
                    {row.label}
                  </th>
                  <td className="border border-neutral-700 px-3 py-1.5 align-top">
                    <InterpolatedText
                      template={row.value}
                      values={values}
                      convertDigits={convertDigits}
                      fieldLabels={fieldLabels}
                      onFocusField={onFocusField}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {/* Tapasil Repeater Table */}
      {cfg.tapasilType === "table" && cfg.tapasilRepeaterField ? (
        <div className="print-avoid-break mt-7">
          <h3 className="mb-2 font-bold underline underline-offset-4">
            {cfg.tapasilTitle ?? "तपसिल"}
          </h3>
          {(() => {
            const fieldDef = procedure.fields.find(
              (f) => f.name === cfg.tapasilRepeaterField
            );
            const cols = fieldDef?.columns ?? [];
            const rows = getRepeaterValue(values, cfg.tapasilRepeaterField);
            return (
              <table className="w-full border-collapse border border-neutral-700 text-[13px]">
                <thead>
                  <tr className="bg-neutral-50">
                    <th className="w-12 border border-neutral-700 px-2 py-1.5 text-center font-semibold">
                      क्र.सं.
                    </th>
                    {cols.map((col) => (
                      <th
                        key={col.key}
                        className="border border-neutral-700 px-2.5 py-1.5 text-left font-semibold"
                      >
                        {col.label.ne}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.length > 0 ? (
                    rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td className="border border-neutral-700 px-2 py-1.5 text-center">
                          {fmtDigit(rIdx + 1)}
                        </td>
                        {cols.map((col) => {
                          const cellVal = (row[col.key] ?? "").trim();
                          return (
                            <td
                              key={col.key}
                              className="border border-neutral-700 px-2.5 py-1.5"
                            >
                              {cellVal ? (
                                fmtDigit(cellVal)
                              ) : (
                                <>
                                  <span className="placeholder-token">
                                    [{col.label.ne}]
                                  </span>
                                  <span className="print-only-dots">
                                    ........
                                  </span>
                                </>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={cols.length + 1}
                        className="border border-neutral-700 px-3 py-3 text-center text-neutral-500"
                      >
                        (विवरण भरिएको छैन)
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            );
          })()}
        </div>
      ) : null}

      {/* Kept together so a signature never prints alone on a page */}
      <div className="print-avoid-break">
        {/* Attachments */}
        {cfg.attachments?.length ? (
          <div className="print-avoid-break mt-6 text-[13px]">
            <h3 className="font-bold underline underline-offset-4">
              संलग्न कागजातहरू:
            </h3>
            <ol className="mt-1.5 space-y-0.5 pl-1">
              {cfg.attachments.map((item, idx) => (
                <li key={idx}>
                  {fmtDigit(idx + 1)}. {item}
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {/* Closing, Optional Thumbprints & Bottom Right Signature Block */}
        <div className="print-signature mt-10 flex flex-wrap items-end justify-between gap-6">
          <div>{showThumbprints ? <ThumbprintGrid /> : null}</div>

          <div className="min-w-[230px] text-left text-[13.5px]">
            <p className="font-bold">
              <InterpolatedText
                template={cfg.closingLabel}
                values={values}
                convertDigits={convertDigits}
                fieldLabels={fieldLabels}
                onFocusField={onFocusField}
              />
            </p>
            <p className="print-sign-space mt-10 text-neutral-700">
              ....................................
            </p>
            <div className="mt-1 space-y-0.5">
              {cfg.applicantSignatureLines.map((line, idx) => (
                <p key={idx} className={idx === 0 ? "font-bold" : ""}>
                  <InterpolatedText
                    template={line}
                    values={values}
                    convertDigits={convertDigits}
                    fieldLabels={fieldLabels}
                    onFocusField={onFocusField}
                  />
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
