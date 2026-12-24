/**
 * Every page of the site: its title and description, in one place. Both are shown at the top of the
 * page, on the cards that link to it, and in search results.
 *
 * `draft` marks a page that works but still waits for its full copy. Drafts carry `noindex` and stay
 * out of sitemap.xml. When the copy is in, delete `draft: true` here.
 */
type Page = {
  title: string;
  description: string;
  draft?: true;
  /** Title and description for shared links, when they differ. */
  social?: { title: string; description: string };
};

const list = {
  "/": {
    title: "Hotel Sales CRM Software From $79/Month | INNtelligent CRM",
    description:
      "A hotel sales CRM built by hotel sales people. Track leads, accounts, RFPs, LNRs and groups with unlimited users, from $79 a month per hotel.",
    social: {
      title: "The hotel sales CRM built by hotel sales people",
      description:
        "Leads, accounts, RFPs, LNRs and groups in one place. Unlimited users from $79 a month per hotel.",
    },
  },

  /* ---------- Features ---------- */
  "/features": {
    title: "Hotel sales CRM features",
    description:
      "Leads, accounts, sales activities, RFP and group tracking, meetings and catering, the marketing plan, reports, multi-property tools and the phone app.",
  },
  "/features/lead-management": {
    title: "Lead and sales funnel management",
    description:
      "Build a list of suspects, set priorities and assign them. When one is ready, turn it into an account with a click.",
    draft: true,
  },
  "/features/accounts-contacts": {
    title: "Accounts and contacts",
    description:
      "Keep every account with its contacts and notes in one place, and copy accounts from one hotel to another.",
    draft: true,
  },
  "/features/sales-activities": {
    title: "Sales activities and calendar",
    description:
      "Plan calls, site visits and follow-ups on one calendar. Reminders show what’s due, and activity tracking shows what got done.",
    draft: true,
  },
  "/features/rfp-lnr-group-tracking": {
    title: "RFP, LNR, group and meeting tracking",
    description:
      "Live report grids show the value of every RFP, LNR, group and meeting, by year and by status.",
    draft: true,
  },
  "/features/meeting-catering": {
    title: "Meeting and catering management",
    description:
      "The INNtelligent Hotel plan has select meeting and catering tools. The INNterprise Hotel plan has the full set.",
    draft: true,
  },
  "/features/hotel-marketing-plan": {
    title: "Hotel marketing plan: Map to Success",
    description:
      "A live plan with your market volume, target accounts, goals and comp set. Export the annual plan to PDF or Excel.",
    draft: true,
  },
  "/features/sales-reports": {
    title: "Sales reports and dashboards",
    description:
      "See where sales time goes, what’s in the pipeline and what closed in the last 90 days.",
    draft: true,
  },
  "/features/multi-property": {
    title: "Multi-property tools",
    description:
      "Copy accounts, contacts and notes from one hotel to another, and let hotel teams send leads to regional sales as they come in.",
    draft: true,
  },
  "/features/mobile-app": {
    title: "INNtelligent CRM on your phone",
    description: "Check accounts, log calls and update opportunities on iPhone or Android.",
    draft: true,
  },

  /* ---------- Hotel types ---------- */
  "/hotel-types": {
    title: "Find the right fit for your hotel",
    description:
      "For sales managers, directors of sales, general managers who sell, regional directors and management companies.",
    draft: true,
  },
  "/hotel-types/select-service-hotels": {
    title: "CRM for select-service hotels",
    description:
      "You have a small sales team and little or no meeting space. Keep leads, accounts and LNRs moving without extra admin.",
    draft: true,
  },
  "/hotel-types/full-service-hotels": {
    title: "CRM for full-service hotels",
    description:
      "You sell rooms, meetings and catering together. The INNterprise Hotel plan adds full meeting and catering management.",
    draft: true,
  },
  "/hotel-types/independent-hotels": {
    title: "CRM for independent and boutique hotels",
    description:
      "One place for your leads, accounts and RFPs, with one price per hotel and unlimited users.",
    draft: true,
  },
  "/hotel-types/extended-stay-hotels": {
    title: "CRM for extended-stay hotels",
    description: "Keep corporate accounts, LNRs and follow-ups for longer stays in one place.",
    draft: true,
  },
  "/hotel-types/management-companies": {
    title: "CRM for hotel management companies",
    description:
      "Your front desks see leads your sales team never hears about. Let them send those leads to regional sales with a quick click.",
    draft: true,
  },
  "/hotel-types/regional-sales-teams": {
    title: "CRM for regional and cluster sales teams",
    description:
      "You sell for several hotels at once. Work them all in one platform and copy accounts between them.",
    draft: true,
  },

  /* ---------- Compare ---------- */
  "/compare": {
    title: "Compare hotel sales CRMs",
    description:
      "See how each sales CRM for hotels compares on price, users, contracts and features. We list our sources, show the date we checked, and say when another tool may suit you better.",
    draft: true,
  },
  "/compare/m1-intel": {
    title: "INNtelligent CRM vs M1 Intel (Matrix)",
    description:
      "How INNtelligent CRM and M1 Intel compare on price, users, contracts and features.",
    draft: true,
  },
  "/compare/event-temple": {
    title: "INNtelligent CRM vs Event Temple",
    description:
      "How INNtelligent CRM and Event Temple compare on price, users, contracts and features.",
    draft: true,
  },
  "/compare/tripleseat": {
    title: "INNtelligent CRM vs Tripleseat",
    description:
      "How INNtelligent CRM and Tripleseat compare on price, users, contracts and features.",
    draft: true,
  },
  "/compare/thynk": {
    title: "INNtelligent CRM vs Thynk",
    description: "How INNtelligent CRM and Thynk compare on price, users, contracts and features.",
    draft: true,
  },
  "/compare/sts-cloud": {
    title: "INNtelligent CRM vs STS Cloud",
    description:
      "How INNtelligent CRM and STS Cloud compare on price, users, contracts and features.",
    draft: true,
  },
  "/compare/delphi": {
    title: "INNtelligent CRM vs Amadeus Delphi",
    description:
      "How INNtelligent CRM and Amadeus Delphi compare on price, users, contracts and features.",
    draft: true,
  },
  "/compare/revinate": {
    title: "Sales CRM or guest CRM? See the difference",
    description:
      "Revinate is a guest marketing CRM: it follows guests who stay with you. INNtelligent CRM is a hotel sales CRM: it follows companies, groups and event planners.",
    draft: true,
  },
  "/compare/spreadsheets-generic-crm": {
    title: "INNtelligent CRM vs spreadsheets and general CRMs",
    description:
      "For hotel sales teams that work in Excel, Salesforce or HubSpot and want a CRM that already uses hotel terms.",
    draft: true,
  },

  /* ---------- Integrations ---------- */
  "/integrations": {
    title: "Integrations",
    description:
      "INNtelligent CRM has Gmail and Microsoft email integrations, plus a Scarlet Connect integration for finding new prospects.",
    draft: true,
  },
  "/integrations/scarlet-connect": {
    title: "Scarlet Connect sales prospecting",
    description: "Find new prospects: Scarlet Connect sends new leads into your pipeline.",
    draft: true,
  },
  "/integrations/email-calendar": {
    title: "Gmail and Microsoft email",
    description:
      "Connect INNtelligent CRM to the email your team already uses: Gmail or Microsoft.",
    draft: true,
  },

  /* ---------- Customers ---------- */
  "/customers": {
    title: "What hotel sales leaders say",
    description:
      "Regional directors, a vice president of sales, a hotel owner and an operations leader on using INNtelligent CRM.",
  },
  "/customers/case-study-management-company": {
    title: "Case study: a growing management company",
    description: "A customer story about front desk leads and a regional sales team.",
    draft: true,
  },
  "/customers/case-study-select-service": {
    title: "Case study: a select-service hotel",
    description: "A customer story about sales at a select-service hotel.",
    draft: true,
  },

  /* ---------- Resources ---------- */
  "/resources": {
    title: "Hotel sales resources",
    description:
      "The blog, common questions, video tutorials, guides and templates for hotel sales teams.",
    draft: true,
  },
  "/resources/glossary": {
    title: "Hotel sales glossary",
    description:
      "Plain meanings of the terms hotel sales teams use: RFP, LNR, SMERF, comp set, BEO, room block and more.",
    draft: true,
  },
  "/resources/templates": {
    title: "Hotel sales templates",
    description:
      "Templates for a hotel sales plan, sales report, call report, lead sheet and prospecting emails.",
    draft: true,
  },
  "/resources/what-is-a-hotel-sales-crm": {
    title: "What is a hotel sales CRM?",
    description:
      "Software that helps a hotel’s sales team win and keep business from companies, groups and event planners.",
    draft: true,
  },
  "/resources/hotel-sales-plan": {
    title: "How to build a hotel sales plan",
    description:
      "A step-by-step guide to a hotel sales and marketing plan: market volume, target accounts, goals and comp set.",
    draft: true,
  },
  "/resources/best-hotel-sales-crm": {
    title: "The best hotel sales CRM: a buyer’s guide",
    description: "What to look for, the main options, and the questions to ask before you sign.",
    draft: true,
  },
  "/blog": {
    title: "Hotel sales blog",
    description:
      "Articles about hotel sales and hotel CRM software, and news from INNtelligent CRM.",
  },
  "/faq": {
    title: "Questions hotel teams ask",
    description:
      "Short answers about the CRM, the price, the free trial, the phone apps and email.",
  },
  "/tutorials": {
    title: "Tutorials and help",
    description:
      "Short videos for new users: take the tour, create leads, add accounts and connect your email.",
  },

  /* ---------- Company and sales ---------- */
  "/pricing": {
    title: "Hotel CRM pricing",
    description:
      "One price per hotel, with unlimited users. INNtelligent Hotel costs $79 a month and INNterprise Hotel costs $134 a month.",
  },
  "/pro": {
    title: "INNtelligent Pro: AI INNtelligent Sales",
    description:
      "We’re building a new version with AI for hotel sales teams. Join the waitlist and we’ll tell you when it’s ready.",
  },
  "/demo": {
    title: "Book a demo",
    description:
      "Bring your questions about your team, your hotels and the reports you need. We’ll show you INNtelligent CRM live.",
  },
  "/sign-up": {
    title: "Sign up",
    description:
      "Choose INNtelligent Hotel or INNterprise Hotel, monthly or yearly. Call or email us to start your plan or to ask for your 30-day free trial.",
  },
  "/about": {
    title: "Built by hotel sales people",
    description:
      "INNtelligent CRM comes from My Hospitality Sales Pro, which trains hotel sales teams and provides sales managers for hire. The company has 20 years in hotel sales.",
    draft: true,
  },
  "/contact": {
    title: "Contact us",
    description: "Questions about INNtelligent CRM, your plan or your hotels? Call or email us.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "What information INNtelligent CRM, LLC collects, how it is used and the choices you have.",
  },
  "/terms-of-service": {
    title: "Terms of Service",
    description: "The agreement that applies when you use INNtelligent CRM.",
  },
} satisfies Record<string, Page>;

export type PagePath = keyof typeof list;
export const pages: Record<PagePath, Page> = list;
export const pagePaths = Object.keys(list) as PagePath[];

/** Overview pages, with the name used in breadcrumbs. */
const overviews: Partial<Record<PagePath, string>> = {
  "/features": "Features",
  "/hotel-types": "Hotel types",
  "/compare": "Compare",
  "/integrations": "Integrations",
  "/customers": "Customers",
  "/resources": "Resources",
};

/** The overview page above a page, or undefined on the first level. */
export function parentOf(path: PagePath) {
  const href = path.slice(0, path.lastIndexOf("/")) as PagePath;
  const label = overviews[href];
  return label ? { label, href } : undefined;
}

/** The pages below an overview page, in the order above. */
export const pagesBelow = (path: PagePath) => pagePaths.filter((p) => p.startsWith(`${path}/`));
