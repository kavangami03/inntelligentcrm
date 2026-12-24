import type { Metadata } from "next";
import { pages, type PagePath } from "@/config/pages";
import { site } from "@/config/site";

/** Shown when someone shares a link: the dashboard on the brand colour, with sample data. */
const picture = {
  url: "/brand/social.jpg",
  width: 1200,
  height: 630,
  alt: "INNtelligent CRM hotel sales dashboard",
};

/**
 * Title, description, canonical address and sharing tags of a page, from `config/pages.ts`.
 * Usage in a page:  export const metadata = pageMetadata("/about");
 */
export function pageMetadata(path: PagePath): Metadata {
  const { title, description, draft, social = { title, description } } = pages[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      images: [picture],
      ...social,
    },
    twitter: { card: "summary_large_image", images: [picture], ...social },
    ...(draft ? { robots: { index: false, follow: true } } : {}),
  };
}
