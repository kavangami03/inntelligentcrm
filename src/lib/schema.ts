import type {
  BreadcrumbList,
  FAQPage,
  Graph,
  Offer,
  Organization,
  SoftwareApplication,
  Thing,
  WebPage,
  WebSite,
} from "schema-dts";
import { faq, plans } from "@/config/home-content";
import { pages, parentOf, type PagePath } from "@/config/pages";
import { pageUrl, site } from "@/config/site";

/**
 * Structured data: one graph per page, whose parts refer to each other by `@id`.
 * The homepage graph follows the content document of December 23, 2026. It has no rating or review
 * markup, because reviews a company publishes about itself do not qualify.
 */
const id = (name: string) => `${pageUrl("/")}#${name}`;
const profile = (label: string) =>
  [...site.socials, ...site.apps].find((l) => l.label === label)!.href;

const organization: Organization = {
  "@type": "Organization",
  "@id": id("organization"),
  name: site.name,
  url: pageUrl("/"),
  logo: `${site.url}/brand/logo.png`,
  foundingDate: "2015",
  description: "INNtelligent CRM is a hotel sales CRM from My Hospitality Sales Pro.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+1-${site.contact.phone}`,
    email: site.contact.email,
    availableLanguage: "en",
  },
  sameAs: ["Facebook", "YouTube", "App Store", "LinkedIn"].map(profile),
};

const website: WebSite = {
  "@type": "WebSite",
  "@id": id("website"),
  url: pageUrl("/"),
  name: site.name,
  inLanguage: "en-US",
  publisher: { "@id": id("organization") },
};

const graph = (...parts: Thing[]): Graph => ({
  "@context": "https://schema.org",
  "@graph": [organization, website, ...parts],
});

/** "$1,548" → "1548.00" */
const amount = (price: string) => Number(price.replace(/[$,]/g, "")).toFixed(2);

const planNotes = [
  "Unlimited users at one select-service or focused-service hotel",
  "Unlimited users at one full-service hotel, with full meeting and catering management",
];

const offers: Offer[] = plans.names.map((name, i) => ({
  "@type": "Offer",
  name,
  description: planNotes[i],
  url: pageUrl("/pricing"),
  price: amount(plans.monthly[i]),
  priceCurrency: "USD",
  priceSpecification: [
    {
      "@type": "UnitPriceSpecification",
      price: amount(plans.monthly[i]),
      priceCurrency: "USD",
      unitCode: "MON",
      unitText: "per hotel per month",
    },
    {
      "@type": "UnitPriceSpecification",
      price: amount(plans.yearly[i]),
      priceCurrency: "USD",
      unitCode: "ANN",
      unitText: "per hotel per year",
    },
  ],
}));

export function homeGraph(): Graph {
  const page: WebPage = {
    "@type": "WebPage",
    "@id": id("webpage"),
    url: pageUrl("/"),
    name: pages["/"].title,
    description: pages["/"].description,
    inLanguage: "en-US",
    isPartOf: { "@id": id("website") },
    about: { "@id": id("software") },
  };
  const software: SoftwareApplication = {
    "@type": "SoftwareApplication",
    "@id": id("software"),
    name: site.name,
    url: pageUrl("/"),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    description:
      "Hotel sales CRM for tracking leads, accounts, RFPs, LNRs, groups and meetings, with unlimited users per hotel.",
    publisher: { "@id": id("organization") },
    audience: { "@type": "BusinessAudience", audienceType: "Hotel sales teams" },
    featureList: [
      "Lead and sales funnel management",
      "Accounts and contacts",
      "Sales activities and calendar",
      "RFP, LNR, group and meeting tracking",
      "Hotel marketing plan (Map to Success)",
      "Sales reports and dashboards",
      "Meeting and catering management",
      "Copy accounts, contacts and notes between hotels",
    ],
    offers,
  };
  const questions: FAQPage = {
    "@type": "FAQPage",
    "@id": id("faq"),
    isPartOf: { "@id": id("webpage") },
    mainEntity: faq.items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return graph(page, software, questions);
}

/** Every page below the homepage: who we are and, on second-level pages, the way back. */
export function pageGraph(path: PagePath): Graph {
  const parent = parentOf(path);
  if (!parent) return graph();
  const trail: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { label: "Home", href: "/" },
      parent,
      { label: pages[path].title, href: path },
    ].map(({ label, href }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: label,
      item: pageUrl(href),
    })),
  };
  return graph(trail);
}
