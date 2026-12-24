"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A list of large cards that slide over each other like a deck. CSS makes the items sticky (see
 * why.css); here each covered card shrinks a little and gets darker behind the next one.
 * Every item holds one card, and in it a `data-shade` layer.
 */
export function StackCards({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(root.current?.children ?? []);
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        items.slice(0, -1).forEach((item, i) => {
          const next = items[i + 1];
          // Not a deck on this screen: the cards simply follow each other
          if (getComputedStyle(next).position !== "sticky") return;
          const stop = (el: HTMLElement) => parseFloat(getComputedStyle(el).top);
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: next,
                // From the moment the next card touches this one until it covers it
                start: () => `top ${stop(item) + item.offsetHeight}px`,
                end: () => `top ${stop(next)}px`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .to(item.firstElementChild, { scale: 0.93 + i * 0.025 }, 0)
            .to(item.querySelector("[data-shade]"), { opacity: 0.35 }, 0);
        });
      });
    },
    { scope: root },
  );
  return (
    <ul ref={root} className={className}>
      {children}
    </ul>
  );
}
