import Link from "next/link";
import type { RichText as Parts } from "@/config/home-content";

/** A sentence with links in it. Links to other websites use a plain anchor. */
export function RichText({ parts }: { parts: Parts }) {
  return parts.map((part) => {
    if (typeof part === "string") return part;
    const Tag = part.href.startsWith("/") ? Link : "a";
    return (
      <Tag key={part.href} href={part.href} className="link">
        {part.label}
      </Tag>
    );
  });
}
