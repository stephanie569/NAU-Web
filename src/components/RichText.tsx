import Link from "next/link";
import type { ReactNode } from "react";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;
const BOLD_PATTERN = /\*\*([^*]+)\*\*/g;

function pushWithBold(nodes: ReactNode[], text: string, nextKey: () => number) {
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const pattern = new RegExp(BOLD_PATTERN.source, "g");
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <strong key={nextKey()} className="font-semibold text-foreground">
        {match[1]}
      </strong>,
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
}

/** Renders plain text with markdown-style [label](href) links and **bold**. */
export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  const nextKey = () => key++;

  const pattern = new RegExp(LINK_PATTERN.source, "g");
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      pushWithBold(nodes, text.slice(lastIndex, match.index), nextKey);
    }

    const label = match[1];
    const href = match[2];
    const isInternal = href.startsWith("/");

    if (isInternal) {
      nodes.push(
        <Link
          key={nextKey()}
          href={href}
          className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a
          key={nextKey()}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          {label}
        </a>,
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    pushWithBold(nodes, text.slice(lastIndex), nextKey);
  }

  return <>{nodes}</>;
}
