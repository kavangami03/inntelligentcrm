import type { ElementType } from "react";
import { cn } from "@/lib/utils";

/** A centred heading. From tablets up it can start a new line at a chosen word. */
export function Headline({
  as: Tag = "h2",
  text,
  breakBefore,
  className,
  id,
}: {
  as?: ElementType;
  text: string;
  breakBefore?: string;
  className?: string;
  id?: string;
}) {
  const second = breakBefore ? Math.max(text.indexOf(breakBefore), 0) : 0;
  return (
    <Tag id={id} className={cn("headline", Tag === "h1" ? "type-h1" : "type-h2", className)}>
      {second > 0 && <span>{text.slice(0, second)}</span>}
      {text.slice(second)}
    </Tag>
  );
}

/** Heading and introduction of a homepage section. */
export function SectionHead({
  intro,
  ...heading
}: Omit<Parameters<typeof Headline>[0], "as"> & { intro?: string }) {
  return (
    <header className="section-head">
      <Headline {...heading} />
      {intro && <p>{intro}</p>}
    </header>
  );
}
