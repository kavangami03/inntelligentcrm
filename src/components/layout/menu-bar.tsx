"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollTrigger } from "@/lib/gsap";

type Item = { label: string; href: string; sheet?: ReactNode };

const OPEN_DELAY = 90;
/** Longer than a diagonal move from a menu name to a link far away in its sheet. */
const SWITCH_DELAY = 130;
const CLOSE_DELAY = 260;

const bare = (path: string) => path.replace(/(.)\/$/, "$1");

/**
 * Header row and its menus. A menu opens on hover (mouse) or on click / Enter, and closes on Escape,
 * on a click outside, and when the pointer or the focus leaves it. Each sheet sits inside its own
 * list item: Tab goes from the name straight into its links, and hovering a sheet keeps it open.
 */
export function MenuBar({
  logo,
  items,
  actions,
}: {
  logo: ReactNode;
  items: Item[];
  actions: ReactNode;
}) {
  // `moved`: another menu was open just before, so the sheet itself stays still and only swaps.
  const [{ open, moved }, setMenu] = useState<{ open: string | null; moved: boolean }>({
    open: null,
    moved: false,
  });
  const [near, setNear] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pointer = useRef("mouse");
  const id = useId();
  const pathname = bare(usePathname());

  const show = useCallback((label: string | null) => {
    clearTimeout(timer.current);
    setMenu((was) =>
      was.open === label ? was : { open: label, moved: label !== null && was.open !== null },
    );
  }, []);
  const later = (label: string | null, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => show(label), ms);
  };

  // The header stays mounted between pages: re-measure scroll triggers and mark the current page.
  useEffect(() => {
    root.current?.querySelectorAll<HTMLAnchorElement>(".sheet a[href]").forEach((link) => {
      if (link.origin === location.origin && bare(link.pathname) === pathname)
        link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      root.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      show(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) show(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, show]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div
      ref={root}
      className="relative h-full border-b border-line"
      data-near={near || undefined}
      data-moved={moved || undefined}
      onPointerEnter={() => setNear(true)}
      onFocus={() => setNear(true)}
    >
      <div className="container-site flex h-full items-center justify-between gap-8 max-bp1400:gap-5">
        <div className="flex h-full min-w-0 items-center gap-9 max-bp1500:gap-6 max-bp1300:gap-4">
          {logo}
          <nav aria-label="Main" className="h-full max-bp1200:hidden">
            <ul className="flex h-full">
              {items.map(({ label, href, sheet }, i) => {
                const active = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li
                    key={label}
                    className="flex items-center"
                    onPointerEnter={(e) =>
                      e.pointerType === "mouse" &&
                      later(sheet ? label : null, open ? SWITCH_DELAY : OPEN_DELAY)
                    }
                    onPointerLeave={(e) => e.pointerType === "mouse" && later(null, CLOSE_DELAY)}
                    onBlur={({ currentTarget, relatedTarget }) => {
                      if (open === label && relatedTarget && !currentTarget.contains(relatedTarget))
                        show(null);
                    }}
                  >
                    {sheet ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={open === label}
                          aria-controls={`${id}-${i}`}
                          className="nav-item"
                          data-active={active || undefined}
                          onPointerDown={(e) => (pointer.current = e.pointerType)}
                          onClick={(e) => {
                            // A mouse click arrives after hover has already opened it: keep it open.
                            const viaMouse = e.detail > 0 && pointer.current === "mouse";
                            show(open === label && !viaMouse ? null : label);
                          }}
                        >
                          {label}
                          <ChevronDown aria-hidden />
                        </button>
                        <div
                          id={`${id}-${i}`}
                          className="sheet"
                          data-open={open === label || undefined}
                          onClick={(e) => (e.target as Element).closest("a") && show(null)}
                        >
                          <div className="container-site">
                            <div className="sheet-box">
                              <div className="sheet-card" data-lenis-prevent>
                                {sheet}
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <Link href={href} className="nav-item" data-active={active || undefined}>
                        {label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        {actions}
      </div>
      <div
        aria-hidden
        className="sheet-veil"
        data-open={open ? "" : undefined}
        onClick={() => show(null)}
      />
    </div>
  );
}
