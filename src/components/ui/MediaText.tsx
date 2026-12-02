import type { ReactNode } from "react";

import { keepCaseTextTogether, keepLegalFormWithName } from "@/lib/typography";

/** Apply the site's Russian typography rules without rewriting the source text. */
export function MediaText({ text }: { text: string }) {
  const formatted = keepCaseTextTogether(keepLegalFormWithName(text));
  const boundSpaces = [...formatted.matchAll(/\s+/gu)].map(([space]) =>
    /^[\u00a0\u202f]+$/u.test(space),
  );
  if (!boundSpaces.includes(true)) return text;

  const parts: ReactNode[] = [];
  let start = 0;
  let cursor = 0;
  let joined = false;

  const addGroup = (end: number) => {
    if (!joined) return;
    parts.push(
      text.slice(cursor, start),
      <span key={start} className="inline-block max-w-full wrap-anywhere">
        {text.slice(start, end)}
      </span>,
    );
    cursor = end;
    joined = false;
  };

  for (const [index, gap] of [...text.matchAll(/\s+/gu)].entries()) {
    if (boundSpaces[index]) {
      joined = true;
    } else {
      addGroup(gap.index);
      start = gap.index + gap[0].length;
    }
  }
  addGroup(text.length);
  parts.push(text.slice(cursor));

  return <>{parts}</>;
}
