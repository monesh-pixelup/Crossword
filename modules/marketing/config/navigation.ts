/** A dropdown entry; `description` is the Geist 12 line under its title in the Platform menu. */
export type NavLink = { label: string; href: string; description?: string };

/** A Platform menu entry: a Crimson title (with its arrow) over a Geist 12 line. */
export type PlatformLink = NavLink & { description: string };

/** A Platform menu channel: as a PlatformLink, with its "Examples" chips and its line's Figma width. */
export type PlatformChannel = PlatformLink & { examples: "assistants" | "agents"; descriptionWidth: number };

export type NavItem = {
  label: string;
  href: string;
  /** Renders a caret; with `children` it opens a dropdown of those pages. */
  hasMenu?: boolean;
  /** Opens the full-width Platform menu (`platformMenu`) on desktop instead of the list dropdown. */
  mega?: boolean;
  children?: NavLink[];
};

// TODO: point these at real routes as the pages get built.
/** Figma "Platform menu · v2" (3572:53): the website products, the AI channels and the Insight card. */
export const platformMenu = {
  sell: {
    label: "Sell",
    links: [
      { label: "Conversational shopping", href: "/conversational-interface", description: "Help shoppers find the right products." },
      { label: "Dynamic landing pages", href: "/dynamic-landing-pages", description: "Match each visit to a relevant experience." },
    ],
  },
  /** The first column's products after Sell. */
  more: [
    { label: "Customer support", href: "/support", description: "Resolve questions and hand off with context." },
    { label: "Retention", href: "/retain", description: "Bring customers back with timely outreach." },
  ],
  channels: [
    {
      label: "AI Assistants",
      href: "/ai-assistants",
      description: "Connect your brand to the assistants shoppers already use.",
      descriptionWidth: 237.539,
      examples: "assistants",
    },
    {
      label: "Personal Agents",
      href: "/personal-agents",
      description: "Connect with agents that help customers shop and manage tasks.",
      descriptionWidth: 213.086,
      examples: "agents",
    },
  ],
  feature: { href: "/blog", alt: "Insight: Turning Interest into Action.", cta: "Read more" },
} satisfies {
  sell: { label: string; links: PlatformLink[] };
  more: PlatformLink[];
  channels: PlatformChannel[];
  feature: { href: string; alt: string; cta: string };
};

// TODO: point these at real routes as the pages get built.
export const primaryNav: NavItem[] = [
  {
    label: "Platform",
    href: "/conversational-interface",
    hasMenu: true,
    mega: true,
    children: [...platformMenu.sell.links, ...platformMenu.more, ...platformMenu.channels],
  },
  { label: "Managed Launch", href: "/managed-launch" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Resources",
    href: "/blog",
    hasMenu: true,
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Journeys", href: "/journeys" },
      // Absolute, as the footer's Docs link: the docs are a separate Worker on crossword.ai/docs.
      { label: "Docs", href: "https://crossword.ai/docs" },
      { label: "Trust & security", href: "/trust-and-security" },
      { label: "About us", href: "/about-us" },
    ],
  },
];

export const ctaLinks = {
  /** The demo booking page (Calendly); links to it open in a new tab (externalLinkProps). */
  bookDemo: "https://calendly.com/anant-crossword/30min",
} as const;

export type FooterLink = {
  label: string;
  /** Omitted for group labels (e.g. "Sell"). */
  href?: string;
  /** Rendered at the faded label colour, as in Figma. */
  muted?: boolean;
};

// TODO: point these at real routes as the pages get built.
export const footerCompanyLinks: FooterLink[] = [
  { label: "Managed Launch", href: "/managed-launch" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  // The docs are a separate Worker on crossword.ai/docs, so the link is absolute (it also works from staging and previews).
  { label: "Docs", href: "https://crossword.ai/docs" },
  { label: "Dashboard", href: "https://app.crossword.ai" },
  { label: "Book a Demo", href: ctaLinks.bookDemo },
  { label: "Privacy", href: "/legal/privacy-policy" },
  { label: "Terms", href: "/legal/terms-of-service" },
  // The Vulnerability Disclosure Program, under the label the earlier site's footer gave it.
  { label: "Security", href: "/legal/vulnerability-disclosure" },
];

/** Platform links in two groups; Figma fades only the "Sell" label. */
export const footerPlatformGroups: FooterLink[][] = [
  [
    { label: "Sell", muted: true },
    { label: "Conversational Interface", href: "/conversational-interface" },
    { label: "Dynamic Landing Pages", href: "/dynamic-landing-pages" },
  ],
  [
    { label: "Retain", href: "/retain" },
    { label: "Support", href: "/support" },
  ],
  [
    { label: "AI Assistants", href: "/ai-assistants" },
    { label: "Personal Agents", href: "/personal-agents" },
  ],
];
