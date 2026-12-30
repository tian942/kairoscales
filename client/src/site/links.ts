/** Menu targets. Old homepage anchors redirect here so shared links keep working. */

export const NAV_LINKS = [
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Services", href: "/services/" },
  { label: "Why Kairo", href: "/why-kairo/" },
  { label: "Results", href: "/results/" },
  { label: "Breakdowns", href: "/business-breakdowns/" },
  { label: "Careers", href: "/careers/" },
  { label: "Become Our Affiliate", href: "/kairo-talent-scout/", reload: true },
  { label: "FREE COLD SALES KIT", href: "/free-kit/" },
];

/** Only applied when the visitor is on `/`. Keep in sync with the script in client/index.html. */
export const HOME_HASH_REDIRECTS: Record<string, string> = {
  "how-it-works": "/how-it-works/",
  services: "/services/",
  "why-kairo": "/why-kairo/",
  "case-studies": "/results/",
  results: "/results/",
  breakdowns: "/business-breakdowns/",
  "business-breakdowns": "/business-breakdowns/",
  careers: "/careers/",
  stuck: "/why-kairo/#stuck",
  "ideal-client": "/why-kairo/#ideal-client",
  mission: "/how-it-works/#mission",
  "free-cold-sales-kit": "/free-kit/",
  "free-kit": "/free-kit/",
};
