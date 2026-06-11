/**
 * Central site configuration for Beat The Inflation (BTI).
 * Migration note (developer-only): this platform was specified in a legacy SRS
 * for a "WFG" agent site; all public branding has been replaced with
 * BTI / Beat The Inflation per the rebrand directive.
 */

export const siteConfig = {
  name: "Beat The Inflation",
  shortName: "BTI",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Beat The Inflation is a financial education platform helping families understand Indexed Universal Life, annuities, and generational wealth transfer — in plain language, without the sales pitch.",
  tagline: "Education first. Legacy always.",
  contact: {
    email: "hello@beattheinflation.example",
    phone: "(555) 010-0114",
    address: "1200 Legacy Drive, Suite 400, Dallas, TX 75201",
    hours: "Mon–Fri, 9:00 AM – 6:00 PM CT",
  },
  social: {
    linkedin: "https://www.linkedin.com",
    youtube: "https://www.youtube.com",
    facebook: "https://www.facebook.com",
  },
  // Placeholder until real license numbers are provided by the sponsor.
  licenseLine:
    "Educational content reviewed by licensed insurance professionals. License number(s): [pending — replace with state license numbers before launch].",
};

export const mainNav = [
  { label: "About", href: "/about" },
  { label: "IUL", href: "/iul" },
  { label: "Annuities", href: "/annuities" },
  { label: "Wealth Transfer", href: "/wealth-transfer" },
  { label: "Partners", href: "/partners" },
  { label: "Tools", href: "/tools" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  learn: [
    { label: "Indexed Universal Life", href: "/iul" },
    { label: "Annuities", href: "/annuities" },
    { label: "Wealth Transfer", href: "/wealth-transfer" },
    { label: "Resources & Guides", href: "/resources" },
  ],
  tools: [
    { label: "IUL Growth Estimator", href: "/tools#iul-growth" },
    { label: "Retirement Income Calculator", href: "/tools#retirement-income" },
    { label: "Insurance Needs Calculator", href: "/tools#insurance-needs" },
    { label: "Is IUL Right for Me?", href: "/tools#iul-quiz" },
  ],
  company: [
    { label: "About BTI", href: "/about" },
    { label: "Our Partners", href: "/partners" },
    { label: "Contact", href: "/contact" },
    { label: "Schedule a Conversation", href: "/contact#schedule" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Disclosures", href: "/legal" },
  ],
} as const;

export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine",
  "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
  "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia",
  "Washington", "West Virginia", "Wisconsin", "Wyoming",
  "District of Columbia",
] as const;
