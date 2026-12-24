import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import "./button.css";

type Look = {
  /** The words on the button. */
  children: string;
  /** Said after them to screen readers, when the words alone don't tell where the button leads. */
  hint?: string;
  /** `solid` for the main action, `outline` beside it or at the end of a section, `quiet` in a card. */
  variant?: "solid" | "outline" | "quiet";
  /** `xs` is only for the line above the header. All others are at least 44px high. */
  size?: "xs" | "sm" | "md" | "lg";
  /** In the circle. `null` for a button of words only. */
  icon?: LucideIcon | null;
};
type ButtonProps = Look &
  (
    | ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "children">)
    | ({ href?: never } & Omit<ComponentProps<"button">, "children">)
  );

/**
 * Every button and button-like link of the site. The colours are semantic, so it adapts inside
 * .theme-dark and .theme-brand. Hover and focus: see button.css.
 */
export function Button({
  children,
  hint,
  variant = "solid",
  size = "md",
  icon: Icon = ArrowRight,
  className,
  ...props
}: ButtonProps) {
  const look = cn("btn", `btn-${variant}`, `btn-${size}`, !Icon && "btn-plain", className);
  const faces = (
    <>
      <span className="btn-face">
        <span>
          {children}
          {hint && <span className="sr-only"> {hint}</span>}
        </span>
        {Icon && <i />}
      </span>
      <span aria-hidden className="btn-face btn-over" data-label={children}>
        {Icon && (
          <i>
            <span>
              <Icon />
              {Icon === ArrowRight && <Icon />}
            </span>
          </i>
        )}
      </span>
    </>
  );
  if (props.href === undefined) {
    return (
      <button type="button" className={look} {...props}>
        {faces}
      </button>
    );
  }
  // Phone and email addresses are not pages
  if (!/^(\/|https?:)/.test(props.href)) {
    const { href, ...rest } = props as ComponentProps<"a">;
    return (
      <a href={href} className={look} {...rest}>
        {faces}
      </a>
    );
  }
  return (
    <Link className={look} {...props}>
      {faces}
    </Link>
  );
}
