export const freight = {
  title: "Freight forwarding, by sea or by air",
  lede: "We arrange the transport of your goods between your supplier and Sri Lanka, in either direction.",
  model: "A cut through sky and sea. A ship crosses the water and a plane flies above it, both from a supplier’s shore on the left to Sri Lanka on the right.",
  modes: [
    { name: "By sea", text: "The usual choice for large, heavy or planned orders." },
    { name: "By air", text: "For goods that are urgent, valuable or small." },
  ],
};

/** General industry information, from RESEARCH.md section 4. */
export const compare = {
  title: "Which one suits your goods?",
  note: "This is general guidance. We will recommend one for your order.",
  rows: [
    { question: "What is it best at?", sea: "Moving large volumes at a lower cost", air: "Speed" },
    { question: "What does it suit?", sea: "Bulky or heavy goods, and orders planned ahead", air: "Urgent, high-value or short-life goods" },
    { question: "How is it priced?", sea: "By the container, or by the space you use in a shared one", air: "By actual weight or by volume, whichever is higher" },
    { question: "What should you watch for?", sea: "Missing a sailing can add weeks", air: "Light but bulky goods can cost more than you expect" },
  ],
};

export const containers = {
  title: "You do not need to fill a container",
  text: "If your order is small, it can share a container with other people’s goods. You pay for the space you use.",
  full: { name: "Full container", code: "FCL", text: "The whole container is yours. It is packed once and opened once." },
  shared: { name: "Shared container", code: "LCL", text: "Your goods travel with others and are separated on arrival, which takes a little longer." },
};

export const quote = {
  title: "What we need for a quote",
  text: "Send what you have. If something is missing, we will ask.",
  items: [
    { title: "What the goods are", text: "A plain description, and what they are used for." },
    { title: "How much there is", text: "The number of boxes, with their size and weight if you know them." },
    { title: "Where they are now", text: "The country and town of the supplier." },
    { title: "Where they need to go", text: "Your address, or the place where we should store them." },
    { title: "When you need them", text: "A date helps us choose between sea and air." },
  ],
  time: { value: "12 to 14 days", label: "Our usual delivery time", note: "It depends on the goods, the route and how they travel. Your quote will confirm it." },
  licence: { value: "Licensed", label: "We hold a freight forwarding licence", note: "Freight forwarding is a licensed business in Sri Lanka. Ask us for the details." },
};
