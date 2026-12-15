export const site = {
  name: "Zoto",
  url: "https://zoto.dev",
  title: "Zoto — Apps by Zoto",
  description:
    "Every app built by Zoto in one place. Start with ZotoBook, a microfinance ERP for loans, savings, members, reporting, POS and ERP.",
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
  /** One or two lines shown on the zoto.dev card. */
  summary: string;
  description: string;
  status: "Live" | "Beta" | "Coming soon";
  /** Icon shown in the card's tile; see `appIcons` in app/page.tsx. */
  icon: "book";
  price?: { amount: number; currency: string };
};

/** Add a new entry here to list another app on zoto.dev. */
export const apps: App[] = [
  {
    slug: "zoto-book",
    name: "ZotoBook",
    url: "https://zotobook.com",
    domain: "zotobook.com",
    category: "Microfinance ERP",
    tagline: "Modern finance infrastructure for everyone.",
    summary: "Microfinance ERP for members, loans, savings, reporting, POS and ERP in one platform.",
    description:
      "One platform to manage members, loans, savings, reporting, POS and ERP — built for the way financial institutions actually work.",
    status: "Live",
    icon: "book",
    price: { amount: 3999, currency: "INR" },
  },
];
