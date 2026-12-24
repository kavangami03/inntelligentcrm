/**
 * Business facts, contact details and menus in ONE place: header, footer, metadata and structured
 * data all read from here. Page titles and descriptions are in `pages.ts`.
 *
 * Facts below are taken from the live inntelligentcrm.com site.
 */
export type NavItem = { label: string; href: string };

/** A link in a header menu. `note` is the short line under its name. */
export type MenuLink = NavItem & { note?: string };
export type MenuColumn = { title?: string; links: MenuLink[] };

/** A group with columns opens a menu. `blurb` and `more` (the overview page) fill its bottom strip. */
export type NavGroup = {
  label: string;
  href: string;
  columns?: MenuColumn[];
  blurb?: string;
  more?: string;
  items?: NavItem[];
};

/** Social profiles with an icon in `layout/social-icon.tsx`. */
export type SocialName = "LinkedIn" | "YouTube" | "Facebook";

export type SiteConfig = {
  name: string;
  /** Production origin, no trailing slash. */
  url: string;
  lang: string;
  locale: string;
  contact: { phone?: string; phoneHref?: string; email?: string; address?: string };
  /** Checked on December 24, 2026: all three open the right page. */
  socials: { label: SocialName; href: string }[];
  /** The phone app in both stores. */
  apps: NavItem[];
  /** Primary header navigation (with mega-menu groups). */
  nav: NavGroup[];
  /** The few links of the footer, and its legal pages. */
  footer: NavItem[];
  legal: NavItem[];
  cta: NavItem;
  login: NavItem;
};

export const site: SiteConfig = {
  name: "INNtelligent CRM",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://inntelligentcrm.com",
  lang: "en",
  locale: "en_US",
  contact: {
    phone: "888-852-4698",
    phoneHref: "tel:+18888524698",
    email: "contact@inntelligentcrm.com",
  },
  socials: [
    // This spelling is right: it is the address LinkedIn gave the page. "inntelligent-crm" does not exist.
    { label: "LinkedIn", href: "https://www.linkedin.com/company/inntellignet-crm/" },
    { label: "YouTube", href: "https://www.youtube.com/@INNtelligentcrm" },
    { label: "Facebook", href: "https://www.facebook.com/INNtelligentCRM" },
  ],
  apps: [
    { label: "App Store", href: "https://apps.apple.com/us/app/inntelligent-crm/id1626019368" },
    {
      label: "Google Play",
      href: "https://play.google.com/store/apps/details?id=com.app.inntelligentcrm",
    },
  ],
  nav: [
    {
      label: "Features",
      href: "/features",
      blurb: "Every module, from the first lead to the monthly report.",
      more: "See all features",
      columns: [
        {
          title: "Find and win business",
          links: [
            {
              label: "Leads & sales funnel",
              href: "/features/lead-management",
              note: "Suspects and priorities",
            },
            {
              label: "Accounts & contacts",
              href: "/features/accounts-contacts",
              note: "Every contact and note",
            },
            {
              label: "Activities & calendar",
              href: "/features/sales-activities",
              note: "Calls, visits, follow-ups",
            },
          ],
        },
        {
          title: "Track the revenue",
          links: [
            {
              label: "RFP, LNR & groups",
              href: "/features/rfp-lnr-group-tracking",
              note: "Live value by status",
            },
            {
              label: "Meetings & catering",
              href: "/features/meeting-catering",
              note: "Full set: INNterprise Hotel",
            },
            {
              label: "Reports & dashboards",
              href: "/features/sales-reports",
              note: "Pipeline, and what closed",
            },
          ],
        },
        {
          title: "Plan and work anywhere",
          links: [
            {
              label: "Hotel marketing plan",
              href: "/features/hotel-marketing-plan",
              note: "Goals, targets, comp set",
            },
            {
              label: "Multi-property tools",
              href: "/features/multi-property",
              note: "Copy between hotels",
            },
            { label: "Mobile app", href: "/features/mobile-app", note: "For iPhone and Android" },
          ],
        },
      ],
      items: [
        { label: "Features overview", href: "/features" },
        { label: "Lead & sales funnel management", href: "/features/lead-management" },
        { label: "Accounts & contacts", href: "/features/accounts-contacts" },
        { label: "Sales activities & calendar", href: "/features/sales-activities" },
        { label: "RFP, LNR, group & meeting tracking", href: "/features/rfp-lnr-group-tracking" },
        { label: "Meeting & catering management", href: "/features/meeting-catering" },
        { label: "Hotel marketing plan", href: "/features/hotel-marketing-plan" },
        { label: "Sales reports & dashboards", href: "/features/sales-reports" },
        { label: "Multi-property tools", href: "/features/multi-property" },
        { label: "Mobile app", href: "/features/mobile-app" },
      ],
    },
    {
      label: "Hotel types",
      href: "/hotel-types",
      blurb:
        "For sales managers, directors of sales, general managers who sell, regional directors and management companies.",
      more: "See all hotel types",
      columns: [
        {
          links: [
            {
              label: "Select-service hotels",
              href: "/hotel-types/select-service-hotels",
              note: "Small team, little meeting space",
            },
            {
              label: "Full-service hotels",
              href: "/hotel-types/full-service-hotels",
              note: "Rooms, meetings and catering",
            },
            {
              label: "Independent & boutique",
              href: "/hotel-types/independent-hotels",
              note: "One price, unlimited users",
            },
            {
              label: "Extended-stay hotels",
              href: "/hotel-types/extended-stay-hotels",
              note: "Corporate accounts and LNRs",
            },
            {
              label: "Management companies",
              href: "/hotel-types/management-companies",
              note: "Front desk leads to regional sales",
            },
            {
              label: "Regional & cluster teams",
              href: "/hotel-types/regional-sales-teams",
              note: "Several hotels in one platform",
            },
          ],
        },
      ],
      items: [
        { label: "All hotel types", href: "/hotel-types" },
        { label: "Select-service hotels", href: "/hotel-types/select-service-hotels" },
        { label: "Full-service hotels", href: "/hotel-types/full-service-hotels" },
        { label: "Independent & boutique hotels", href: "/hotel-types/independent-hotels" },
        { label: "Extended-stay hotels", href: "/hotel-types/extended-stay-hotels" },
        { label: "Hotel management companies", href: "/hotel-types/management-companies" },
        { label: "Regional & cluster sales teams", href: "/hotel-types/regional-sales-teams" },
      ],
    },
    {
      label: "Compare",
      href: "/compare",
      blurb:
        "We list our sources, show the date we checked, and say when another tool may suit you better.",
      more: "Compare hotel sales CRMs",
      columns: [
        {
          links: [
            { label: "M1 Intel (Matrix)", href: "/compare/m1-intel" },
            { label: "Event Temple", href: "/compare/event-temple" },
            { label: "Tripleseat", href: "/compare/tripleseat" },
            { label: "Thynk", href: "/compare/thynk" },
            { label: "STS Cloud", href: "/compare/sts-cloud" },
            { label: "Amadeus Delphi", href: "/compare/delphi" },
            { label: "Revinate", href: "/compare/revinate", note: "A guest marketing CRM" },
            {
              label: "Spreadsheets & general CRMs",
              href: "/compare/spreadsheets-generic-crm",
              note: "Excel, Salesforce, HubSpot",
            },
          ],
        },
      ],
      items: [
        { label: "Compare overview", href: "/compare" },
        { label: "vs M1 Intel (Matrix)", href: "/compare/m1-intel" },
        { label: "vs Event Temple", href: "/compare/event-temple" },
        { label: "vs Tripleseat", href: "/compare/tripleseat" },
        { label: "vs Thynk", href: "/compare/thynk" },
        { label: "vs STS Cloud", href: "/compare/sts-cloud" },
        { label: "vs Amadeus Delphi", href: "/compare/delphi" },
        { label: "vs Revinate", href: "/compare/revinate" },
        { label: "vs spreadsheets & generic CRMs", href: "/compare/spreadsheets-generic-crm" },
      ],
    },
    {
      label: "Resources",
      href: "/resources",
      blurb: "Guides, templates and answers for hotel sales teams.",
      more: "See all resources",
      columns: [
        {
          title: "Get to know us",
          links: [
            { label: "Tutorials & help", href: "/tutorials", note: "Short videos for new users" },
            {
              label: "Integrations",
              href: "/integrations",
              note: "Gmail, Microsoft and more",
            },
            {
              label: "Customers & reviews",
              href: "/customers",
              note: "What hotel leaders say",
            },
            { label: "About us", href: "/about", note: "Built by hotel sales people" },
          ],
        },
        {
          title: "Get better at hotel sales",
          links: [
            { label: "Blog", href: "/blog", note: "Articles about hotel sales" },
            {
              label: "Glossary",
              href: "/resources/glossary",
              note: "RFP, LNR and other terms",
            },
            {
              label: "Templates",
              href: "/resources/templates",
              note: "Sales plans, call reports",
            },
            {
              label: "Hotel sales plan",
              href: "/resources/hotel-sales-plan",
              note: "A step-by-step guide",
            },
          ],
        },
        {
          title: "Choose a CRM",
          links: [
            {
              label: "What is a hotel CRM?",
              href: "/resources/what-is-a-hotel-sales-crm",
              note: "What it does for a team",
            },
            {
              label: "Best hotel sales CRM",
              href: "/resources/best-hotel-sales-crm",
              note: "A buyer’s guide",
            },
            { label: "FAQ", href: "/faq", note: "Price, free trial and apps" },
            { label: "Contact us", href: "/contact", note: "Call or email the team" },
          ],
        },
      ],
      items: [
        { label: "Resources hub", href: "/resources" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/faq" },
        { label: "Hotel sales glossary", href: "/resources/glossary" },
        { label: "Hotel sales templates", href: "/resources/templates" },
        { label: "What is a hotel sales CRM?", href: "/resources/what-is-a-hotel-sales-crm" },
        { label: "Hotel sales plan guide", href: "/resources/hotel-sales-plan" },
        { label: "Best hotel sales CRM", href: "/resources/best-hotel-sales-crm" },
        { label: "Integrations", href: "/integrations" },
        { label: "Customers & reviews", href: "/customers" },
        { label: "Tutorials & help", href: "/tutorials" },
      ],
    },
    { label: "Pricing", href: "/pricing" },
    { label: "INNtelligent Pro", href: "/pro" },
  ],
  footer: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Customers", href: "/customers" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Tutorials & help", href: "/tutorials" },
    { label: "About us", href: "/about" },
    { label: "Contact us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ],
  cta: { label: "Book a demo", href: "/demo" },
  login: { label: "Log in", href: "https://live-client.inntelligentcrm.com/" },
};

export const contactLinks: NavItem[] = [
  { label: site.contact.phone!, href: site.contact.phoneHref! },
  { label: site.contact.email!, href: `mailto:${site.contact.email}` },
];

/** Full address of a page. Every address ends in a slash, as on the current website. */
export const pageUrl = (path: string) => `${site.url}${path.replace(/\/?$/, "/")}`;
