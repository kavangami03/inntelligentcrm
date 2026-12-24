"use client";

import { useEffect } from "react";

/** The clicks the client wants to count, by the page they lead to. */
const byPage: Record<string, string> = {
  "/demo": "book_demo",
  "/pricing": "see_pricing",
  "/sign-up": "sign_up",
  "/pro": "join_waitlist",
};

function eventFor(link: HTMLAnchorElement) {
  if (link.protocol === "tel:") return "call";
  if (link.protocol === "mailto:") return /waitlist/i.test(link.href) ? "join_waitlist" : undefined;
  if (link.origin !== location.origin) return undefined;
  // To another part of the same page, like "Skip to main content"
  if (link.hash && link.pathname === location.pathname) return undefined;
  // Menu links are ways around the site. Only the buttons in a menu count.
  if (link.closest("nav") && !link.classList.contains("rounded-btn")) return undefined;
  return byPage[link.pathname.replace(/\/$/, "")];
}

/**
 * Puts these clicks into `window.dataLayer` as separate events: book_demo, see_pricing, sign_up,
 * call and join_waitlist. Google Tag Manager reads them from there once it is added. Until then
 * nothing leaves the browser.
 */
export function ClickEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>("a[href]");
      const event = link && eventFor(link);
      if (!event) return;
      const page = window as Window & { dataLayer?: object[] };
      (page.dataLayer ??= []).push({
        event,
        link_text: link.innerText.replace(/\s+/g, " ").trim(),
        link_url: link.href,
        page_path: location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
