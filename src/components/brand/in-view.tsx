"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/**
 * Marks a block that is still below the screen with `data-wait` and removes the mark once it has
 * scrolled into view. CSS gives the waiting block its start state, so the entrance plays exactly
 * once, never flashes, and the finished state is what shows without JavaScript.
 */
export function InView({ children, ...props }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          el.dataset.wait = "";
          return;
        }
        delete el.dataset.wait;
        seen.disconnect();
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      delete el.dataset.wait;
    };
  }, []);

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
