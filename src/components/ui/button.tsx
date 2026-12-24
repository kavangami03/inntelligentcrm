import Link from "next/link";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * One button system for links and buttons. Every size is ≥44px tall (touch target).
 * Variants use semantic colours, so they adapt inside .theme-dark / .theme-brand sections.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-btn font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 max-bp576:whitespace-normal [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-primary-hover",
        secondary: "bg-ink text-canvas hover:opacity-90",
        outline: "border border-current/25 text-ink hover:border-current",
        ghost: "text-ink hover:bg-surface-2",
        link: "rounded-none text-link underline-offset-4 hover:underline",
      },
      size: {
        sm: "min-h-11 px-5 text-small",
        md: "min-h-12 px-6 text-h6",
        lg: "min-h-13 px-7 text-h6",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonVariants>;
type LinkButtonProps = Variants & ComponentProps<typeof Link>;
type NativeButtonProps = Variants & ComponentProps<"button"> & { href?: never };

export function Button(props: LinkButtonProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, className, ...rest } = props as LinkButtonProps;
    return <Link className={cn(buttonVariants({ variant, size }), className)} {...rest} />;
  }
  const { variant, size, className, type = "button", ...rest } = props as NativeButtonProps;
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...rest} />
  );
}
