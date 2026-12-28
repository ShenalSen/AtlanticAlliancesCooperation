/** Copy for the inner pages. Facts come from CONTENT.md; general industry notes come from RESEARCH.md. */

export const services = {
  title: "Seven services, one company",
  lede: "Use us for the whole import, or only the part you need help with.",
  groups: [
    { href: "/services/sourcing-and-trade", action: "Sourcing and trade", items: [["Global Sourcing", "We connect you with suppliers we trust, anywhere in the world."], ["Import & Export", "We buy, sell and trade across borders, in both directions."]] },
    { href: "/services/freight-forwarding", action: "Freight forwarding", items: [["Freight Forwarding", "Your goods travel by sea or by air."]] },
    { href: "/services/customs-clearance", action: "Customs clearance", items: [["Customs Clearance", "We prepare the documents and clear the goods."]] },
    { href: "/services/storage-and-delivery", action: "Storage and delivery", items: [["Warehousing & Distribution", "Secure storage, then out to where the goods are needed."], ["Logistics & Transportation", "Careful cargo handling and coordinated delivery."], ["Door-to-Door Delivery", "One shipment, managed from origin to destination."]] },
  ],
  helpTitle: "Not sure which one you need?",
  help: [
    { need: "I know what I want, but not who makes it", href: "/services/sourcing-and-trade", answer: "Start with sourcing" },
    { need: "I have a supplier, and need the goods brought here", href: "/services/freight-forwarding", answer: "Start with freight" },
    { need: "My goods are on their way, and I need them cleared", href: "/services/customs-clearance", answer: "Start with customs" },
    { need: "My goods have arrived, but I have nowhere to keep them", href: "/services/storage-and-delivery", answer: "Start with storage" },
    { need: "I want someone to look after all of it", href: "/contact", answer: "Talk to us" },
  ],
};

export const sourcing = {
  title: "Find the right supplier, anywhere in the world",
  lede: "Tell us what you need. We look for a supplier who can make it, and we handle the trade between you.",
  model: "Suppliers appear as lights around your request. The ones that fit turn blue, and one is linked to you with a line that turns teal as it arrives.",
  stages: [
    { title: "You describe the product", text: "What it is, how many you need and what matters most to you." },
    { title: "We search for a match", text: "We look among international suppliers for the ones that fit." },
    { title: "We connect you", text: "You choose, and the goods can start their journey to Sri Lanka." },
  ],
  trade: {
    title: "We trade in both directions",
    items: [
      { title: "Import", text: "We bring products from suppliers abroad to businesses in Sri Lanka. You can ask for something on our product list, or for something new.", href: "/products", action: "See the products" },
      { title: "Export", text: "We also handle goods going the other way, from Sri Lanka to buyers overseas. Freight and documents are arranged by the same team.", href: "/contact", action: "Ask about exporting" },
    ],
  },
  example: {
    title: "What a good request looks like",
    text: "The more a supplier knows, the closer the first offer will be. Here is an example. If you do not have every detail, send what you have.",
    rows: [["Product", "Reusable PP cups with lids"], ["Size", "500 ml"], ["Quantity", "10,000 pieces"], ["Finish", "One-colour logo on the side"], ["Needed by", "The end of March"], ["Deliver to", "Our shop in Kandy"]],
    note: "Example only",
  },
};

export const customs = {
  title: "Customs clearance, prepared before your goods arrive",
  lede: "Goods wait when papers are missing. We prepare the documents early, so the gate can open.",
  model: "Four documents line up beside a gate and are checked one by one. The gate opens, and a lorry passes through as its container turns from blue to teal.",
  stages: [
    { title: "Collect the papers", text: "We gather what the shipment needs from you and your supplier." },
    { title: "Check the details", text: "Quantities, values and descriptions should agree on every page." },
    { title: "Clear the goods", text: "The declaration goes in, and the goods are released to you." },
  ],
  documents: {
    title: "The usual documents",
    note: "This is general information. What you need depends on the goods, and the rules can change. We will tell you what applies to your shipment.",
    rows: [
      { name: "Commercial invoice", from: "Your supplier", text: "What was sold, to whom and for how much" },
      { name: "Packing list", from: "Your supplier", text: "What is in each box, with weights and sizes" },
      { name: "Bill of lading or air waybill", from: "The shipping line or airline", text: "Proof that the goods were taken on board, and who may collect them" },
      { name: "Customs declaration", from: "The importer or their agent", text: "The formal statement customs uses to work out duty" },
      { name: "Permits, for some goods", from: "The authority in charge", text: "Permission for controlled goods, such as some electronics" },
    ],
    link: { label: "Sri Lanka Customs", href: "https://www.customs.gov.lk/" },
  },
  delays: {
    title: "What slows goods down",
    items: [
      { title: "Papers that disagree", text: "One page says 200 boxes and another says 210." },
      { title: "Vague descriptions", text: "“Parts” or “samples” does not tell customs what the goods are." },
      { title: "A missing permit", text: "Some goods need approval before they leave the supplier. Ask us before you order." },
    ],
  },
};

export const storage = {
  title: "Stored safely, then brought to your door",
  lede: "When your goods land, we can store them, share them out between your locations, or bring them straight to you.",
  model: "Cartons fill the shelves of a warehouse. A lorry leaves along a road that splits towards three buildings, whose doors light up as the goods arrive.",
  stages: [
    { title: "Into storage", text: "Goods are received, counted and put on the shelf." },
    { title: "On the road", text: "We coordinate the lorry, the load and the time." },
    { title: "To every door", text: "One address or several, each gets its own part of the order." },
  ],
  parts: {
    title: "Three services that join up",
    items: [
      { title: "Warehousing & Distribution", text: "Secure storage for as long as you need it. Take everything at once, or call off a little at a time.", when: "Useful when goods arrive before you need them" },
      { title: "Logistics & Transportation", text: "Careful handling between the port, the warehouse and your address, with the timing planned.", when: "Useful when you have goods to move within Sri Lanka" },
      { title: "Door-to-Door Delivery", text: "One shipment, managed from the supplier’s door to yours. You deal with us, and we deal with everyone else.", when: "Useful when you do not want to manage the stages" },
    ],
  },
  before: {
    title: "Help the lorry find you",
    text: "Most delivery problems are small and easy to avoid. Tell us these before the day.",
    items: [["Access", "Is there a narrow road, a low gate or a time limit for lorries?"], ["Unloading", "Do you have people or a forklift to unload?"], ["Contact", "Who will be there to receive and sign for the goods?"]],
  },
};

export const about = {
  title: "Building global connections. Creating local opportunities.",
  lede: "We are an importing and trading company based in Sri Lanka. We connect suppliers across the world with businesses here.",
  model: "Many blue lines from across the world draw together at one bright point, then spread out as teal lines to many places.",
  story: {
    title: "Who we are",
    paragraphs: [
      "Atlantic Alliances Cooperation (Pvt) Ltd provides quality products through reliable sourcing, competitive prices and strong international partnerships.",
      "Businesses in Sri Lanka want more from world markets: more choice, better prices and suppliers they can count on. Reaching those suppliers takes contacts, paperwork and transport. We bring the three together, so that you can get on with your own work.",
    ],
  },
  // Drafted for the company from its profile. Waiting for its approval.
  vision: { title: "Our vision", text: "To be the company that businesses in Sri Lanka trust to connect them with the world." },
  mission: { title: "Our mission", text: "To bring quality products to local markets through reliable sourcing, fair costs and clear communication, and to build partnerships that last." },
  strengths: {
    title: "What we are good at",
    items: [
      { title: "Strong market knowledge", text: "We know what sells here and where it is made." },
      { title: "Competitive solutions", text: "We look for the option that gives you the best value." },
      { title: "A professional, responsive team", text: "You get an answer, and it comes from someone who knows your order." },
      { title: "A transparent, reliable process", text: "You can see each step before we take it." },
    ],
  },
};

export const why = {
  title: "Five reasons, one company",
  lede: "We are the bridge between suppliers abroad and your business. These five things hold it up.",
  model: "A bridge grows across the sea from suppliers abroad to Sri Lanka. Each reason raises one tower with its cables, and a lorry drives on to it. At the end it reaches the far shore.",
  stages: [
    { title: "Reliable global network", text: "Strong connections with international partners we trust." },
    { title: "End-to-end solutions", text: "Importing, freight forwarding and logistics from one company." },
    { title: "Competitive solutions", text: "Cost-effective options that fit your business." },
    { title: "Quality and transparency", text: "Clear communication and dependable service." },
    { title: "Customer-focused approach", text: "Consistent support, and relationships that last." },
  ],
  notice: {
    title: "What you will notice",
    rows: [
      ["Instead of chasing several companies", "You have one number to call"],
      ["Instead of a fixed package", "You get options, with the reasons for each"],
      ["Instead of silence while goods travel", "You hear where they are and what comes next"],
      ["Instead of surprises at customs", "The papers are prepared early"],
    ],
  },
  proof: { title: "The experience behind it", text: "We hold a freight forwarding licence, and we have been doing this for more than six years." },
};

export const contact = {
  title: "Tell us what you need",
  lede: "Ask about a product, a shipment or a price. Suppliers who would like to work with us are welcome too.",
};
