/** Company facts. Source: CONTENT.md. Change them here and they change everywhere. */
export type SocialLink = { id: "facebook" | "instagram" | "linkedin"; label: string; href: string; placeholder?: boolean };

export const site = {
  name: "Atlantic Alliances Cooperation (Pvt) Ltd",
  shortName: "Atlantic Alliances",
  tagline: "Building Global Connections. Creating Local Opportunities.",
  description: "A Sri Lanka-based importing and trading company. We find products abroad, move them by sea or air, clear them through customs and deliver them.",
  url: "https://www.atlanticaliances.com",
  address: { street: "No. 48, Princes Gate", locality: "Colombo 12", country: "Sri Lanka", countryCode: "LK" },
  phone: { display: "+94 113 484 042", href: "tel:+94113484042" },
  email: "atlanticalliancescooperation@gmail.com",
  hours: "Monday to Friday, 9.00 AM to 5.30 PM",
  // TO REPLACE: these open the networks' home pages until the company supplies its own.
  social: [
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/", placeholder: true },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/", placeholder: true },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/", placeholder: true },
  ] satisfies SocialLink[] as SocialLink[],
};

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Why Choose Us", href: "/why-choose-us" },
];

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Image Credits", href: "/image-credits" },
];

/** Confirmed by the owner. */
export const facts = [
  { value: "6+", label: "years of experience" },
  { value: "500+", label: "shipments handled" },
  { value: "200+", label: "clients served" },
];
