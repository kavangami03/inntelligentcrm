import Link from "next/link";
import type { ReactNode } from "react";
import { Headline } from "@/components/brand/headline";
import { DemoCta } from "@/components/sections/demo-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { demoCta } from "@/config/home-content";
import { pages, parentOf, type PagePath } from "@/config/pages";
import type { NavItem } from "@/config/site";
import { pageGraph } from "@/lib/schema";
import "./inner-page.css";

/** A page of this site, shown with its own title and description, or any other link with a note. */
export type PageLink = PagePath | (NavItem & { note?: string });

type HeroProps = {
  title: string;
  description?: string;
  /** The overview page this page belongs to. */
  parent?: NavItem;
  /** Main button. `null` leaves it out. */
  cta?: NavItem | null;
};

/** Centred title of every page below the homepage. */
export function PageHero({ title, description, parent, cta }: HeroProps) {
  return (
    <section className="page-hero bg-surface">
      <div className="container-site">
        {parent && (
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href={parent.href}>{parent.label}</Link>
              </li>
            </ol>
          </nav>
        )}
        <Headline as="h1" text={title} />
        {description && <p className="page-lead">{description}</p>}
        {cta && (
          <p className="page-cta">
            <Button href={cta.href} size="lg">
              {cta.label}
            </Button>
          </p>
        )}
      </div>
    </section>
  );
}

/** Cards that lead to other pages. */
export function PageLinks({
  links,
  title,
  label,
}: {
  links: readonly PageLink[];
  title?: string;
  label: string;
}) {
  return (
    <nav className="page-links container-site" aria-label={title ?? label}>
      {title && <h2 className="type-h3">{title}</h2>}
      <ul>
        {links.map((link) => {
          const { label, href, note } =
            typeof link === "string"
              ? { label: pages[link].title, href: link, note: pages[link].description }
              : link;
          return (
            <li key={href}>
              <Link href={href}>
                <b>{label}</b>
                {note && <span>{note}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Every page below the homepage: title and description from `config/pages.ts`, the page's own
 * content, cards to other pages and the closing call to action.
 */
export function InnerPage({
  path,
  cta = demoCta.cta,
  children,
  links = [],
  linksTitle = pages[path].draft ? "This page is coming soon. Until then, see" : "Related pages",
  closing = true,
}: Pick<HeroProps, "cta"> & {
  path: PagePath;
  children?: ReactNode;
  links?: readonly PageLink[];
  /** Heading above the cards. `null` leaves it out, for pages whose cards are the content. */
  linksTitle?: string | null;
  /** The "Book a demo" panel at the end. */
  closing?: boolean;
}) {
  const { title, description } = pages[path];
  return (
    <>
      <PageHero title={title} description={description} parent={parentOf(path)} cta={cta} />
      {children}
      {links.length > 0 && (
        <PageLinks links={links} title={linksTitle ?? undefined} label={title} />
      )}
      {closing && <DemoCta />}
      <JsonLd data={pageGraph(path)} />
    </>
  );
}
