import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Secondary action: plain bold text with an arrow that never leaves its last word. */
export function TextLink({
  children,
  className,
  ...props
}: { children: string } & Omit<ComponentProps<typeof Link>, "children">) {
  const last = children.lastIndexOf(" ") + 1;
  return (
    <Link className={cn("arrow-link", className)} {...props}>
      {children.slice(0, last)}
      <span className="whitespace-nowrap">
        {children.slice(last)}
        <ArrowRight aria-hidden />
      </span>
    </Link>
  );
}
