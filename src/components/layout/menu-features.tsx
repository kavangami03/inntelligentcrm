"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const MenuScreens = lazy(() => import("./menu-screens"));

type Column = { title?: string; rows: { href: string; row: ReactNode }[] };

/**
 * The modules, grouped by job. The screen beside them shows the module under the pointer or the
 * keyboard focus, and stays on the last one, so it never blinks between two rows.
 */
export function MenuFeatures({ columns }: { columns: Column[] }) {
  const [on, setOn] = useState(columns[0].rows[0].href);
  const [near, setNear] = useState(false);
  const preview = useRef<HTMLDivElement>(null);

  // The menus join the page on the first touch of the header. The screens load then, not before.
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      seen.disconnect();
    });
    seen.observe(preview.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="menu-features">
      {columns.map(({ title, rows }) => (
        <div key={title} className="menu-column">
          <p>{title}</p>
          <ul>
            {rows.map(({ href, row }) => (
              <li
                key={href}
                data-on={href === on || undefined}
                onPointerEnter={() => setOn(href)}
                onFocus={() => setOn(href)}
              >
                {row}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div ref={preview} aria-hidden className="menu-preview">
        {near && (
          <Suspense>
            <MenuScreens on={on} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
