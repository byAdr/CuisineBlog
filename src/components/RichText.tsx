import Link from "next/link";
import type { ReactNode } from "react";
import { link } from "@/lib/ui";

export function RichText({ text }: { text: string }) {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match = pattern.exec(text);
  while (match) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const [full, label, href] = match;
    nodes.push(
      href.startsWith("http") ? (
        <a key={match.index} href={href} className={link}>
          {label}
        </a>
      ) : (
        <Link key={match.index} href={href} className={link}>
          {label}
        </Link>
      ),
    );
    last = match.index + full.length;
    match = pattern.exec(text);
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
