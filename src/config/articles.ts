/**
 * The articles on the current website, newest first. They are not part of this project yet, so the
 * links lead to their present addresses. Move the articles to the same addresses before this site
 * replaces the current one, or the links (and Google's results) will break.
 */
const posts = [
  [
    "2024-10-21",
    "INNtelligent CRM offering Integration with Scarlet Connect Sales Prospecting",
    "inntelligent-crm-offering-integration-with-scarlet-connect-sales-prospecting",
  ],
  [
    "2020-03-16",
    "Potential Ways to Increase Hotel Sales in Turn Enhance Revenue",
    "potential-ways-to-increase-hotel-sales-in-turn-enhance-revenue",
  ],
  [
    "2020-03-09",
    "Why is Hotel Relationship Manager Necessary For Hotels?",
    "why-is-hotel-relationship-manager-necessary-for-hotels",
  ],
  [
    "2020-02-17",
    "Role of CRM software in Streamlining a Hotel Business",
    "role-of-crm-software-in-streamlining-a-hotel-business",
  ],
  [
    "2020-02-10",
    "Why is Hotel CRM Tool a Necessity For Managing a Hotel Business?",
    "why-is-hotel-crm-tool-a-necessity-for-managing-a-hotel-business",
  ],
  [
    "2020-01-20",
    "What is the Importance of Customer Management Software?",
    "importance-of-customer-management-software",
  ],
  [
    "2020-01-10",
    "How to Increase Hotel Sales Effectively?",
    "how-to-increase-hotel-sales-effectively",
  ],
  [
    "2019-12-17",
    "Let’s Know How to Maintain Records with Hotel Sales Tracking",
    "lets-know-how-to-maintain-records-with-hotel-sales-tracking",
  ],
  [
    "2019-12-09",
    "How to Manage Customers Data Securely Through Customer Management Software?",
    "how-to-manage-customers-data-securely-through-customer-management-software",
  ],
  [
    "2019-11-17",
    "Have you thought of the future of Hotel CRM systems?",
    "have-you-thought-of-the-future-of-hotel-crm-systems",
  ],
  [
    "2019-11-08",
    "Have You Installed Hotel Customer Relationship Management Software Yet?",
    "have-you-installed-hotel-customer-relationship-management-software-yet",
  ],
] as const;

const day = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export const articles = posts.map(([date, label, slug]) => ({
  label,
  href: `https://inntelligentcrm.com/blog/${slug}/`,
  note: day.format(Date.parse(date)),
}));

/** Video tutorials on the INNtelligent CRM YouTube channel. */
const video = (label: string, id: string, length: string) => ({
  label,
  href: `https://www.youtube.com/watch?v=${id}`,
  note: `Video on YouTube, ${length} minutes`,
});

export const videos = {
  quickTour: video("Quick tour", "TrORRHFnr7w", "1:40"),
  fullTour: video("Full tour for new users", "FuxOeChZBY4", "4:56"),
  leads: video("Create new leads", "eeagzO7vjBA", "4:27"),
  accounts: video("Add an account", "YoXCNFGQf_8", "2:48"),
  microsoft: video("Connect Microsoft email", "_O9aVGS4jh4", "1:39"),
  gmail: video("Use the Gmail extension", "c2oE_hMjK2o", "5:34"),
} as const;
