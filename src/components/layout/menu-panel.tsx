"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { Phone, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

type Item = { label: string; href: string; list?: ReactNode };

/** Full-screen menu for ≤1199px: Esc closes, scroll locks, focus moves in, stays in and returns. */
export function MenuPanel({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    const header = button?.closest("header")?.getBoundingClientRect();
    if (header) panel.current?.style.setProperty("--menu-top", `${header.bottom}px`);
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button?.focus();
      }
      if (e.key !== "Tab" || !panel.current || !button) return;
      const stops = [button, ...panel.current.querySelectorAll<HTMLElement>("a, button")].filter(
        (el) => el.offsetParent !== null,
      );
      const at = stops.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? at - 1 : at + 1;
      if (at === -1 || next < 0 || next >= stops.length) {
        e.preventDefault();
        stops[(next + stops.length) % stops.length]?.focus();
      }
    };
    // The menu does not exist above 1199px: let go of the page if the window grows.
    const wide = window.matchMedia("(min-width: 1200px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <div className="hidden max-bp1200:block">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="menu-toggle"
      >
        <svg aria-hidden viewBox="0 0 28 28" className="size-7">
          <path d="M3 10H25" />
          <path d="M3 18H25" />
        </svg>
      </button>

      <div
        ref={panel}
        id={id}
        className="menu-panel"
        data-open={open ? "" : undefined}
        data-lenis-prevent
        onClick={(e) => {
          if (!(e.target as Element).closest("a")) return;
          setOpen(false);
          setSection(null);
        }}
      >
        <nav aria-label="Mobile" className="container-site">
          <ul>
            {items.map(({ label, href, list }, i) => {
              const expanded = section === label;
              return (
                <li key={label} data-on={expanded || undefined}>
                  {list ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={`${id}-${i}`}
                        onClick={() => setSection(expanded ? null : label)}
                        className="menu-name"
                      >
                        {label}
                        <Plus aria-hidden />
                      </button>
                      <div id={`${id}-${i}`} hidden={!expanded}>
                        {list}
                      </div>
                    </>
                  ) : (
                    <Link href={href} className="menu-name">
                      {label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="menu-end">
            <Button href={site.cta.href} size="lg">
              {site.cta.label}
            </Button>
            <Button href={site.contact.phoneHref} size="lg" variant="outline" icon={Phone}>
              {site.contact.phone!}
            </Button>
            <Button href={site.login.href} size="lg" variant="outline" icon={null}>
              {site.login.label}
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
