/** Names and groups from CONTENT.md. `tell` lists what helps a supplier quote; it makes no claim about the product. */
export const products = [
  { id: "car-speakers", name: "Car speakers", group: "Electronics", tell: "Size, power rating, and the cars they are for" },
  { id: "smart-cameras", name: "V380 Pro smart cameras", group: "Electronics", tell: "Indoor or outdoor use, and the plug type you need" },
  { id: "lunch-boxes", name: "Compartment lunch boxes", group: "Home and food service", tell: "Number of compartments, colour, and any printing" },
  { id: "pp-cups", name: "Reusable polypropylene (PP) cups and lids", group: "Home and food service", tell: "Volume, lid type, and any printing" },
  { id: "baby-denim-suits", name: "Baby denim suits", group: "Baby clothing", tell: "Ages or sizes, colours, and how many of each" },
  { id: "baby-cotton-suits", name: "Baby suits, 100% cotton", group: "Baby clothing", tell: "Ages or sizes, colours, and how many of each" },
  { id: "pvc-boards", name: "PVC foam boards", group: "Materials and industrial", tell: "Thickness, sheet size, and colour" },
  { id: "mill-rollers", name: "Rice mill milling rollers", group: "Materials and industrial", tell: "The make of your mill, and the roller’s diameter and length" },
  { id: "floral-foam", name: "Floral foam", group: "Materials and industrial", tell: "Block size, for fresh or dried flowers, and pieces per box" },
];

export const productGroups = [...new Set(products.map((p) => p.group))].map((name) => ({ name, items: products.filter((p) => p.group === name).map((p) => p.name) }));

export const productsPreview = {
  title: "Nine products we can help you source",
  text: "These are goods we know how to source. Looking for something else? Ask us.",
};

export const productsPage = {
  title: "Products we can help you source",
  lede: "Choose one to see it turn. We source each order from a supplier that fits it.",
  model: "A turning line drawing of the chosen product.",
  other: { title: "Looking for something else?", text: "This list is where we start, not where we stop. Tell us what you need, and we will look for a supplier." },
};
