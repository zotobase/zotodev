export const site = {
  name: "Zoto",
  url: "https://zoto.dev",
  title: "Zoto — Apps by Zoto",
  description:
    "Every app built by Zoto in one place. Start with Zoto Book, a microfinance ERP for loans, savings, members, reporting, POS and ERP.",
  nav: [
    { label: "Apps", href: "/#apps" },
    { label: "Blog", href: "https://blog.zoto.dev" },
  ],
} as const;

export type App = {
  slug: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  tagline: string;
  description: string;
  modules: string[];
  facts: { label: string; value: string }[];
  status: "Live" | "Beta" | "Coming soon";
  price?: { amount: number; currency: string };
};

/** Add a new entry here to list another app on zoto.dev. */
export const apps: App[] = [
  {
    slug: "zoto-book",
    name: "Zoto Book",
    url: "https://zotobook.com",
    domain: "zotobook.com",
    category: "Microfinance ERP",
    tagline: "Modern finance infrastructure for everyone.",
    description:
      "One platform to manage members, loans, savings, reporting, POS and ERP — built for the way financial institutions actually work.",
    modules: ["Loans", "Savings", "Members", "Accounts", "Reporting", "Expenses", "POS", "ERP"],
    facts: [
      { label: "Pricing", value: "₹3,999 / month" },
      { label: "Trial", value: "7 days, no card" },
      { label: "Setup", value: "No IT team needed" },
    ],
    status: "Live",
    price: { amount: 3999, currency: "INR" },
  },
];
