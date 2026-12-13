import React from "react";
import { renderFormattedInline } from "./renderFormattedInline";

type Props = {
  title: string;
  category: string;
  content: string;
  coverImage: string | null;
  coverAlt: string;
};

export default function AdminArticlePreview({
  title,
  category,
  content,
  coverImage,
  coverAlt,
}: Props) {
  const blocks = content
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="rounded-xl border border-[#dbe2e9] bg-[#fcfcfd] p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-[#e4f1ed] px-2.5 py-0.5 font-semibold text-[#12263a]">
          {category || "Category"}
        </span>
        <span className="text-neutral-500">Styled Blog Preview</span>
      </div>

      <h3 className="text-2xl font-bold leading-snug text-[#12263a]">
        {title || "Your Blog Post Title"}
      </h3>

      {coverImage && (
        <div className="my-4 overflow-hidden rounded-lg border border-[#dbe2e9] bg-white p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt={coverAlt || title || "Cover preview"}
            className="mx-auto max-h-72 w-full rounded object-contain"
          />
        </div>
      )}

      <div className="mt-4 space-y-3.5 text-[15px] leading-7 text-neutral-800">
        {blocks.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Start typing or use the toolbar buttons to preview how your article will look.
          </p>
        ) : (
          blocks.map((block, idx) => {
            const lines = block
              .split("\n")
              .map((l) => l.trim())
              .filter(Boolean);

            if (lines.length === 1 && /^###\s+/.test(lines[0])) {
              return (
                <h4 key={idx} className="pt-2 text-lg font-bold text-[#12263a]">
                  {renderFormattedInline(lines[0].replace(/^###\s+/, ""))}
                </h4>
              );
            }

            if (lines.length === 1 && /^##?\s+/.test(lines[0])) {
              return (
                <h3 key={idx} className="pt-2 text-xl font-bold text-[#12263a]">
                  {renderFormattedInline(lines[0].replace(/^##?\s+/, ""))}
                </h3>
              );
            }

            if (lines.every((l) => /^[-*]\s+/.test(l))) {
              return (
                <ul key={idx} className="list-disc space-y-1.5 pl-6">
                  {lines.map((l, i) => (
                    <li key={i}>{renderFormattedInline(l.replace(/^[-*]\s+/, ""))}</li>
                  ))}
                </ul>
              );
            }

            if (lines.every((l) => /^\d+\.\s+/.test(l))) {
              return (
                <ol key={idx} className="list-decimal space-y-1.5 pl-6">
                  {lines.map((l, i) => (
                    <li key={i}>{renderFormattedInline(l.replace(/^\d+\.\s+/, ""))}</li>
                  ))}
                </ol>
              );
            }

            return (
              <p key={idx}>
                {lines.map((line, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <br />}
                    {renderFormattedInline(line)}
                  </React.Fragment>
                ))}
              </p>
            );
          })
        )}
      </div>
    </div>
  );
}