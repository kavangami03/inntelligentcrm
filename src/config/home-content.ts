import type { NavItem } from "@/config/site";

/**
 * Homepage copy, word for word from the content document of December 23, 2026, in page order.
 * The lines marked in red there are not published and not in this repository: they wait for an answer.
 */

/** Text with links in it. */
export type RichText = readonly (string | NavItem)[];

export const topBar = {
  text: "New: INNtelligent Pro is coming.",
  link: { label: "Join the waitlist", href: "/pro" },
} as const;

export const hero = {
  kicker: "INNtelligent CRM by My Hospitality Sales Pro",
  title: "The hotel sales CRM built by hotel sales people",
  lead: "Keep every lead, account, RFP, LNR and group in one place. Know who to call next, and show the revenue your team is bringing in, at one hotel or across your whole region.",
  primary: { label: "Book a demo", href: "/demo" },
  secondary: { label: "See pricing", href: "/pricing" },
  notes: ["From $79 a month per hotel", "Unlimited users", "30-day free trial"],
  screen: "INNtelligent CRM dashboard showing hotel sales opportunities by status",
  photos: {
    call: "A smiling woman on a phone call at her desk",
    client: "A smiling man on the phone on a sofa in a hotel lounge",
  },
} as const;

export const facts = [
  { title: "20 years in hotel sales", text: "From the team at My Hospitality Sales Pro" },
  { title: "Launched in 2015", text: "Made for hotel sales from the start" },
  { title: "Unlimited users", text: "At every hotel, on both plans" },
  { title: "No long-term contract", text: "Pay monthly or yearly" },
] as const;

export const what = {
  title: "What is INNtelligent CRM?",
  lead: "INNtelligent CRM is a hotel sales CRM. Your sales team uses it to find new business, look after accounts, track RFPs, LNRs, groups and meetings, and report the revenue they win.",
  text: "Many products sold as hospitality CRM or hotel CRM software do a different job: they send marketing to past guests. If you want a CRM for hotels that sell to companies, groups and event planners, look for a hospitality sales CRM.",
  table: {
    caption: "Which hotel CRM do you need?",
    columns: ["Hotel sales CRM", "Guest marketing CRM", "General sales CRM"],
    rows: [
      {
        label: "Who uses it",
        cells: [
          "Sales managers, directors of sales, regional teams",
          "Marketing and reservations teams",
          "Any sales team",
        ],
      },
      {
        label: "Who it follows",
        cells: ["Companies, groups and event planners", "Guests who stay with you", "Any contact"],
      },
      {
        label: "What it handles",
        cells: [
          "Leads, accounts, RFPs, LNRs, groups, meetings, sales calls",
          "Guest profiles, email campaigns, direct bookings",
          "Deals, once you set it up for hotels",
        ],
      },
      {
        label: "Examples",
        cells: [
          "INNtelligent CRM, Event Temple, M1 Intel Matrix",
          "Revinate",
          "Salesforce, HubSpot",
        ],
      },
    ],
  },
  links: [
    { label: "What is a hotel sales CRM?", href: "/resources/what-is-a-hotel-sales-crm" },
    { label: "Sales CRM or guest CRM? See the difference", href: "/compare/revinate" },
  ],
} as const;

export const lost = {
  title: "Where hotel sales work gets lost",
  /** One paragraph, split by sentence for the layout. */
  story: [
    "A lead reaches the front desk and waits for someone to pass it on.",
    "An RFP sits in one person’s inbox.",
    "The marketing plan is written once and never opened again.",
    "Then the owner asks what sales is working on, and you lose an afternoon to a spreadsheet.",
  ],
  aside: [
    "You’re not the only one. Hotel sales trainer Doug Kennedy has written about sellers who track leads with ",
    {
      label: "paper lead sheets, Outlook folders and Post-it notes",
      href: "https://www.costar.com/article/63081679/complex-customer-relationship-management-systems-baffle-hotel-sales-teams",
    },
    ", often because their system is too complex.",
  ] satisfies RichText,
  answer:
    "INNtelligent CRM keeps that work in one place and uses the words your team already knows: suspect, prospect, definite, LNR.",
} as const;

export const who = {
  title: "Find the right fit for your hotel",
  cards: [
    {
      id: "select",
      title: "Select-service hotels",
      text: "You have a small sales team and little or no meeting space. Keep leads, accounts and LNRs moving without extra admin.",
      link: { label: "CRM for select-service hotels", href: "/hotel-types/select-service-hotels" },
      alt: "A bright, simple hotel room with a made bed and a large window",
    },
    {
      id: "full",
      title: "Full-service hotels",
      text: "You sell rooms, meetings and catering together. The INNterprise Hotel plan adds full meeting and catering management.",
      link: { label: "CRM for full-service hotels", href: "/hotel-types/full-service-hotels" },
      alt: "Round tables set for a banquet in a hotel event space",
    },
    {
      id: "management",
      title: "Hotel management companies",
      text: "Your front desks see leads your sales team never hears about. Let them send those leads to regional sales with a quick click.",
      link: { label: "CRM for management companies", href: "/hotel-types/management-companies" },
      alt: "A front desk agent handing a key card to a guest, next to a service bell",
    },
    {
      id: "regional",
      title: "Regional and cluster sales teams",
      text: "You sell for several hotels at once. Work them all in one platform and copy accounts between them.",
      link: { label: "CRM for regional sales teams", href: "/hotel-types/regional-sales-teams" },
      alt: "A salesperson in a shirt, jacket over the arm, walking past tall windows",
    },
  ],
  more: [
    "We also work with ",
    { label: "independent and boutique hotels", href: "/hotel-types/independent-hotels" },
    " and ",
    { label: "extended-stay hotels", href: "/hotel-types/extended-stay-hotels" },
    ".",
  ] satisfies RichText,
} as const;

export const several = {
  title: "Sell for several hotels without typing it all again",
  text: "Good hotel management CRM software lets you do the work once. If an account suits three of your hotels, copy it to each one with its contacts and your notes, then get back to selling.",
  picture:
    "One account being copied from Riverside Inn to two more hotels, with its contacts and notes",
  points: [
    {
      lead: "Copy, then sell.",
      text: "Accounts, contacts and notes move between hotels without retyping.",
    },
    {
      lead: "Cross-sell your group.",
      text: "When a client travels to another of your markets, offer them your hotel there.",
    },
    {
      lead: "Catch front desk leads.",
      text: "Hotel teams send leads to regional sales as they come in.",
    },
    { lead: "Add everyone.", text: "Every hotel’s plan includes unlimited users." },
  ],
  quote: {
    text: "I can copy my contacts, notes, and accounts with the utmost of ease from one hotel to another.",
    name: "Aaron S",
    role: "Vice President of Sales",
  },
  link: { label: "See multi-property tools", href: "/features/multi-property" },
} as const;

export const features = {
  title: "Hotel sales software for your whole sales day",
  intro:
    "A hotel CRM system only helps if people keep it up to date. Each tool here answers a question your team asks every week.",
  items: [
    {
      id: "leads",
      title: "Which leads should we work first?",
      text: "Build a list of suspects, set priorities and assign them. When one is ready, turn it into an account with a click.",
      link: { label: "Lead and sales funnel", href: "/features/lead-management" },
      alt: "List of suspects with their priority and the salesperson they are assigned to",
    },
    {
      id: "calendar",
      title: "Who do I need to call today?",
      text: "Plan calls, site visits and follow-ups on one calendar. Reminders show what’s due, and activity tracking shows what got done.",
      link: { label: "Sales activities and calendar", href: "/features/sales-activities" },
      alt: "Week calendar with calls, site visits and follow-ups",
    },
    {
      id: "grid",
      title: "What is each RFP, LNR and group worth?",
      text: "Live report grids show the value of every RFP, LNR, group and meeting, by year and by status.",
      link: { label: "RFP, LNR and group tracking", href: "/features/rfp-lnr-group-tracking" },
      alt: "Report grid listing hotel RFPs by value and status",
    },
    {
      id: "plan",
      title: "Are we following our marketing plan?",
      text: "Map to Success is a live plan with your market volume, target accounts, goals and comp set. Export the annual plan to PDF or Excel.",
      link: { label: "Hotel marketing plan", href: "/features/hotel-marketing-plan" },
      alt: "Map to Success marketing plan with market volume, goals, target accounts and comp set",
    },
    {
      id: "revenue",
      title: "What revenue is each salesperson bringing in?",
      text: "See where sales time goes, what’s in the pipeline and what closed in the last 90 days.",
      link: { label: "Sales reports and dashboards", href: "/features/sales-reports" },
      alt: "Report of closed and pipeline revenue for each salesperson, and where their time goes",
    },
    {
      id: "meetings",
      title: "Can we handle meetings and catering too?",
      text: "Manage meetings and catering. The INNterprise Hotel plan has the full set of tools.",
      link: { label: "Meeting and catering", href: "/features/meeting-catering" },
      alt: "Day view of four function rooms with the meetings and events booked in them",
    },
  ],
  extras: [
    {
      title: "Take it with you.",
      text: "Check accounts, log calls and update opportunities on iPhone or Android.",
      href: "/features/mobile-app",
    },
    {
      title: "Connect your email.",
      text: "Gmail and Microsoft email integrations.",
      href: "/integrations/email-calendar",
    },
    {
      title: "Find new prospects.",
      text: "Scarlet Connect sends new leads into your pipeline.",
      href: "/integrations/scarlet-connect",
    },
  ],
  link: { label: "See all features", href: "/features" },
} as const;

export const smart = {
  title: "S.M.A.R.T. goals your sales team can see",
  intro: "You set the goals. INNtelligent CRM shows how the team is doing against them.",
  /** Label of the line in the drawing that the bars rise to. */
  goalLine: "Goal",
  goals: [
    { word: "Specific.", text: "Set goals for your own team, hotel and market." },
    { word: "Measurable.", text: "Follow progress on the dashboard in real time." },
    { word: "Accountable.", text: "See who is working on what, and where time is going." },
    { word: "Results driven.", text: "Link sales activity to prospect and definite revenue." },
    { word: "Tracking.", text: "Pull a monthly report when your GM or owner asks." },
  ],
} as const;

type Reason = {
  title: string;
  text: string;
  link?: NavItem;
  quote?: { text: string; name: string; role: string };
};

export const why: {
  title: string;
  alt: string;
  /** On the name badge: who is behind the CRM, in the words of the first reason. */
  badge: { company: string; years: string; what: string };
  /** Sample content for the drawing of the built-in tips. */
  tips: {
    alt: string;
    title: string;
    calls: readonly { segment: string; says: string; questions: readonly string[] }[];
  };
  price: { unit: string; users: string };
  reasons: readonly Reason[];
} = {
  title: "Why hotel sales teams choose INNtelligent CRM",
  alt: "A salesperson with a laptop and two clients talking in a lounge",
  tips: {
    alt: "A corporate account on the phone, and the built-in tip with questions to ask it",
    title: "Questions to ask",
    calls: [
      {
        segment: "Corporate",
        says: "“We’re looking for a hotel for our team.”",
        questions: [
          "How often do your people travel here?",
          "Which hotels do they use now?",
          "Who agrees the rate?",
        ],
      },
      {
        segment: "Sports group",
        says: "“We need rooms for a tournament.”",
        questions: [
          "How many teams are coming?",
          "Which nights do you need?",
          "Do you need early breakfast?",
        ],
      },
      {
        segment: "Wedding",
        says: "“We’re getting married in June.”",
        questions: [
          "How many guests need rooms?",
          "Which nights will they stay?",
          "Where is the reception?",
        ],
      },
    ],
  },
  badge: { company: "My Hospitality Sales Pro", years: "20 years", what: "in hotel sales" },
  price: { unit: "a month per hotel", users: "Unlimited users" },
  reasons: [
    {
      title: "It was made by people who sell hotels",
      text: "INNtelligent CRM comes from My Hospitality Sales Pro, which trains hotel sales teams and provides sales managers for hire. The company has 20 years in hotel sales.",
      link: { label: "Our story", href: "/about" },
    },
    {
      title: "New salespeople can pick it up",
      text: "The screens use hotel terms, and built-in tips suggest questions to ask for each market segment.",
      quote: {
        text: "By far, the biggest advantage of INNtelligent CRM is the simplicity.",
        name: "Noreen",
        role: "Hotel Owner",
      },
    },
    {
      title: "You know the price before you call",
      text: "Two plans, one price per hotel, unlimited users and no hidden fees.",
    },
  ],
};

/** Shortened from the live site, never reworded. Customers keep their own spelling. */
export const stories = {
  title: "What hotel sales leaders say",
  quotes: [
    {
      quote:
        "I am the DOS for multiple hotels and strive to be successful and organized at each location! Without Inntelligent CRM I would be lost and lose ground on work that has been done.",
      name: "Christy H",
      role: "Regional Director of Sales",
    },
    {
      quote:
        "We selected INNtelligent CRM for our growing Management Company because it allows our hotels’ front desk team to quickly click and send leads to our Regional Sales team…",
      name: "Nick W",
      role: "Senior Director of Operations",
    },
    {
      quote:
        "The reports help me to always know where my team is in their sales efforts and goals that I have set for them.",
      name: "Kari W",
      role: "Regional Director of Sales",
    },
  ],
  link: { label: "Read more customer stories", href: "/customers" },
} as const;

export const plans = {
  title: "Hotel CRM pricing: one price per hotel, unlimited users",
  names: ["INNtelligent Hotel", "INNterprise Hotel"],
  labels: { bestFor: "Best for", monthly: "Monthly", yearly: "Yearly" },
  bestFor: ["Select-service and focused-service hotels", "Full-service hotels"],
  monthly: ["$79", "$134"],
  yearly: ["$899", "$1,548"],
  saving: ["$49", "$60"],
  rows: [
    { feature: "Users", cells: ["Unlimited", "Unlimited"] },
    {
      feature: "Sales funnel, goals, marketing plan and revenue tracking",
      cells: ["Included", "Included"],
    },
    { feature: "Meeting and catering management", cells: ["Select tools", "Full tools"] },
  ],
  cta: { label: "Sign up", href: "/sign-up" },
  note: "30-day free trial. No hidden fees. No long-term contract.",
  link: { label: "See full pricing and compare plans", href: "/pricing" },
} as const;

export const compare = {
  title: "Looking at M1 Intel, Event Temple or Delphi?",
  text: "See how each sales CRM for hotels compares on price, users, contracts and features. We list our sources, show the date we checked, and say when another tool may suit you better.",
  link: { label: "Compare hotel sales CRMs", href: "/compare" },
  /** Labels in the sketch of the comparison sheet: no figures and no claims. */
  sheet: {
    columns: ["INNtelligent", "M1 Intel", "Event Temple"],
    rows: ["Price", "Users", "Contracts", "Features"],
    notes: ["Sources listed", "Date checked"],
  },
} as const;

export const steps = {
  title: "How to get started",
  items: [
    { title: "Book a demo", text: "Tell us about your hotel or hotels and see the CRM live." },
    { title: "Try it for 30 days", text: "Use it on your own leads and accounts." },
    {
      title: "Choose a plan",
      text: "Pay monthly or yearly for each hotel. Invite as many users as you like.",
    },
  ],
  cta: { label: "Book a demo", href: "/demo" },
} as const;

/** Say nothing about Pro's features, dates or price until the client confirms them. */
export const pro = {
  label: "Coming soon",
  title: "INNtelligent Pro: AI INNtelligent Sales",
  text: "We’re building a new version with AI for hotel sales teams. Join the waitlist and we’ll tell you when it’s ready.",
  cta: { label: "Join the waitlist", href: "/pro" },
  photo: "Hotel at night with its lights on, mirrored in the pool",
} as const;

/** Also the source of the FAQ structured data, so the page and the markup always match. */
export const faq = {
  title: "Questions hotel teams ask",
  items: [
    {
      q: "What is a hotel sales CRM?",
      a: "A hotel sales CRM is software that helps a hotel’s sales team win and keep business from companies, groups and event planners. It keeps leads, accounts, RFPs, negotiated rates, sales calls and reports in one place. You may also see it called a hospitality sales CRM, a sales CRM for hotels or hotel sales management software. It differs from a guest CRM, which markets to people who stay.",
    },
    {
      q: "How much does a hotel sales CRM cost?",
      a: "INNtelligent CRM costs $79 a month per hotel for the INNtelligent Hotel plan and $134 a month per hotel for the INNterprise Hotel plan. Yearly prices are $899 and $1,548. Both plans include unlimited users at that hotel, so adding a salesperson or a front desk team does not change the price.",
    },
    {
      q: "Who is INNtelligent CRM for?",
      a: "INNtelligent CRM is for hotel sales teams: sales managers, directors of sales, general managers who sell, regional directors and management companies. The INNtelligent Hotel plan suits select-service hotels. The INNterprise Hotel plan suits full-service hotels that need full meeting and catering management.",
    },
    {
      q: "Can one sales team manage several hotels?",
      a: "Yes. Regional and cluster teams can work across several hotels in INNtelligent CRM and copy accounts, contacts and notes from one hotel to another. Front desk teams can also send leads to the regional sales team. Each hotel has its own plan, and each plan includes unlimited users.",
    },
    {
      q: "Is there a free trial or a contract?",
      a: "There is a 30-day free trial, and there is no long-term contract. After the trial you can pay monthly or yearly for each hotel. Call 888-852-4698 or book a demo to ask for your trial.",
    },
    {
      q: "Does INNtelligent CRM work with my phone and email?",
      a: "Yes. INNtelligent CRM has apps for iPhone and Android, so you can check accounts, log calls and update opportunities away from your desk. It also has Gmail and Microsoft email integrations, plus a Scarlet Connect integration for finding new prospects.",
    },
    {
      q: "Is INNtelligent CRM the same as “Intelligent CRM”?",
      a: "No. INNtelligent CRM is hotel sales software from My Hospitality Sales Pro, and its website is inntelligentcrm.com. The name starts with “INN”, as in a hotel. Other products with similar names are not connected to it.",
    },
  ],
  link: { label: "See all questions", href: "/faq" },
} as const;

/** Closing call to action, on every page. */
export const demoCta = {
  title: "See how it would work at your hotel",
  text: "Bring your questions about your team, your hotels and the reports you need. We’ll show you INNtelligent CRM live.",
  /** What is asked on the drawn demo call, and the words of `text` that light up with it. */
  questions: [
    { about: "your team", ask: "Can everyone on my team use it?" },
    { about: "your hotels", ask: "Can I work on all my hotels in it?" },
    { about: "the reports you need", ask: "Can I pull a report for my owner?" },
  ],
  picture:
    "A demo call: one person asks about the team, the hotels and the reports, and the other shows each answer in INNtelligent CRM",
  cta: { label: "Book a demo", href: "/demo" },
  call: "Call",
  email: "Or email",
} as const;
