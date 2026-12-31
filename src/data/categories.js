export const CATEGORIES = [
  {
    id: "recycling-recovery",
    title: "Recycling & Recovery",
    pillar: "primary",
    accent: "green",
    badge: "Circular Supply",
    image: "/categories/recycling-recovery.jpeg",
    summary:
      "Graded, export-ready secondary raw materials matched to mill, smelter, and reprocessor requirements.",
    specs: [
      "Ferrous & non-ferrous scrap (HMS 1&2, copper, aluminum)",
      "Recovered fiber (OCC, Kraft & industrial paper bales)",
      "Secondary polymers (PET, HDPE, LDPE & PP grades)",
    ],
  },
  {
    id: "import-export-trading",
    title: "Import / Export Trading",
    pillar: "primary",
    accent: "ocean",
    badge: "Core Division",
    image: "/categories/import-export-trading.jpeg",
    summary:
      "Bulk and FCL container import/export execution across the GCC and global ports with structured Incoterms.",
    specs: [
      "20ft / 40ft HC FCL ocean freight & port drayage",
      "FOB, CIF, CFR & EXW trade terms",
      "HS classification, origin & pre-shipment inspection",
    ],
  },
  {
    id: "sourcing-solutions",
    title: "Sourcing Solutions",
    pillar: "secondary",
    accent: "royal",
    badge: "Procurement",
    image: "/categories/sourcing-solutions.jpeg",
    summary:
      "Direct factory sourcing, vendor vetting, sample verification, and multi-supplier consolidation.",
    specs: [
      "Direct mill & wholesale supplier identification",
      "Price negotiation & quality inspection",
      "Single-container multi-vendor consolidation",
    ],
  },
  {
    id: "general-merchandise",
    title: "General Merchandise",
    pillar: "secondary",
    accent: "ocean",
    badge: "Wholesale",
    image: "/categories/general-merchandise.jpeg",
    summary:
      "Commercial and retail-ready bulk lots tailored for GCC distributors and recurring importers.",
    specs: [
      "Flexible mixed-SKU container loading",
      "Packaging & consumer bulk goods",
      "Recurring monthly allocation supply",
    ],
  },
  {
    id: "industrial-supplies",
    title: "Industrial Supplies",
    pillar: "secondary",
    accent: "green",
    badge: "MRO & Plant",
    image: "/categories/industrial-supplies.jpeg",
    summary:
      "Industrial consumables, hardware, safety gear, and project-based procurement delivered to site or port.",
    specs: [
      "MRO consumables, PPE & safety gear",
      "Commercial tools, valves, fittings & spares",
      "Scheduled industrial & warehouse replenishment",
    ],
  },
];

export const PRIMARY_CATEGORIES = CATEGORIES.filter(
  (c) => c.pillar === "primary",
);
export const SECONDARY_CATEGORIES = CATEGORIES.filter(
  (c) => c.pillar === "secondary",
);
