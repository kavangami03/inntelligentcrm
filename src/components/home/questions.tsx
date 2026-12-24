"use client";

import { useId, useState, type CSSProperties } from "react";
import { ChevronRight } from "lucide-react";
import "./faq.css";

/**
 * The questions in a list, the chosen answer on a sheet that joins its question. On tablets and
 * phones the answer opens below the question. One answer is always open, and all of them are
 * always in the HTML.
 */
export function Questions({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="faq" style={{ "--count": items.length, "--open": open } as CSSProperties}>
      {items.map(({ q, a }, i) => (
        <div
          key={q}
          className="faq-item"
          data-open={open === i || undefined}
          style={{ "--row": i + 1 } as CSSProperties}
        >
          <h3>
            <button
              type="button"
              aria-expanded={open === i}
              aria-disabled={open === i || undefined}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(i)}
            >
              {q}
              <ChevronRight aria-hidden />
            </button>
          </h3>
          <div id={`${id}-${i}`} className="faq-answer">
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
