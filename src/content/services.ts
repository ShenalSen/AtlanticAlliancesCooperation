/** The seven services, grouped into four pages so that none is thin. */
export const servicePages = [
  { slug: "sourcing-and-trade", name: "Sourcing and Trade", covers: ["Global Sourcing", "Import & Export"], summary: "Finding the right supplier, and trading with them." },
  { slug: "freight-forwarding", name: "Freight Forwarding", covers: ["Sea freight", "Air freight"], summary: "Moving your goods by sea or by air." },
  { slug: "customs-clearance", name: "Customs Clearance", covers: ["Documents", "Clearance"], summary: "Preparing the papers and clearing the goods." },
  {
    slug: "storage-and-delivery",
    name: "Storage and Delivery",
    covers: ["Warehousing & Distribution", "Logistics & Transportation", "Door-to-Door Delivery"],
    summary: "Keeping your goods safe, then bringing them to you.",
  },
].map((s) => ({ ...s, href: `/services/${s.slug}` }));

export const allServices = [
  { name: "Global Sourcing", href: "/services/sourcing-and-trade" },
  { name: "Import & Export", href: "/services/sourcing-and-trade" },
  { name: "Freight Forwarding", href: "/services/freight-forwarding" },
  { name: "Customs Clearance", href: "/services/customs-clearance" },
  { name: "Warehousing & Distribution", href: "/services/storage-and-delivery" },
  { name: "Logistics & Transportation", href: "/services/storage-and-delivery" },
  { name: "Door-to-Door Delivery", href: "/services/storage-and-delivery" },
];
