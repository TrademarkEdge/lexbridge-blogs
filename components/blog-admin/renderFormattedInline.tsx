import React from "react";

const LINK_SPLIT_REGEX =
  /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^\s)]+\)|https?:\/\/[^\s<]+)/g;

export function renderFormattedInline(text: string): React.ReactNode[] {
  return text.split(LINK_SPLIT_REGEX).map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }

    const mdLink = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)$/);
    if (mdLink) {
      const href = mdLink[2];
      const isExt = /^https?:\/\//i.test(href);
      return (
        <a
          key={idx}
          href={href}
          target={isExt ? "_blank" : undefined}
          rel={isExt ? "noopener noreferrer" : undefined}
          className="font-medium text-[#1d4ed8] underline break-all"
        >
          {mdLink[1]}
        </a>
      );
    }

    if (/^https?:\/\//i.test(part)) {
      const cleanUrl = part.replace(/[.,!?;:]+$/, "");
      const trailing = part.slice(cleanUrl.length);
      return (
        <React.Fragment key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#1d4ed8] underline break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}