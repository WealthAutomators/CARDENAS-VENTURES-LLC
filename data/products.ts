import { Product } from "@/types";

export const products: Product[] = [
  // —— Electronics (new) ——
  {
    id: "p1",
    slug: "portable-solar-bank",
    name: "Portable Solar Power Bank 20K",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/portable-solar-bank-1.jpg", "/products/portable-solar-bank-2.jpg"],
    description:
      "Rugged 20,000mAh power bank with dual USB-C ports and a fold-out solar panel for top-ups on the trail or at home.",
    features: ["20,000mAh capacity", "Fold-out solar panel", "Dual USB-C PD output", "IP65 weather-ready shell"],
    specifications: { Capacity: "20,000mAh", Output: "USB-C PD 22.5W", Weight: "420g", Color: "Forest Charcoal" },
    price: 64.99,
    salePrice: 52.99,
    rating: 4.7,
    reviews: 218,
    stock: 90,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "CV-EL-001",
  },
  {
    id: "p2",
    slug: "smart-led-strip-kit",
    name: "Smart Color LED Strip Kit",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/smart-led-strip-kit-1.jpg", "/products/smart-led-strip-kit-2.jpg"],
    description:
      "16ft app-controlled LED strip with scene presets, music sync and warm-to-cool whites for living rooms and desks.",
    features: ["16ft cuttable strip", "App & voice control", "Music sync mode", "Warm & cool white tones"],
    specifications: { Length: "16 ft", Connectivity: "Wi-Fi 2.4GHz", Colors: "16 million", Color: "White PCB" },
    price: 39.99,
    rating: 4.5,
    reviews: 164,
    stock: 110,
    sku: "CV-EL-002",
  },
  // —— Home & Kitchen (2 new + 1 reused air-fryer) ——
  {
    id: "p3",
    slug: "cast-iron-skillet-set",
    name: "Seasoned Cast Iron Skillet Set",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/cast-iron-skillet-set-1.jpg", "/products/cast-iron-skillet-set-2.jpg"],
    description:
      "Pre-seasoned 8\" and 10\" skillet duo for stovetop, oven and campfire cooking with even heat retention.",
    features: ["Two-skillet set", "Pre-seasoned finish", "Oven & campfire safe", "Helper handles"],
    specifications: { Sizes: '8" + 10"', Material: "Cast Iron", Finish: "Pre-seasoned", Color: "Black" },
    price: 69.99,
    salePrice: 54.99,
    rating: 4.8,
    reviews: 312,
    stock: 55,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "CV-HK-001",
  },
  {
    id: "p4",
    slug: "air-fryer",
    name: "Digital Air Fryer 5.8Qt",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/air-fryer-1.jpg", "/products/air-fryer-2.jpg"],
    description:
      "Large-capacity air fryer with 8 preset cooking functions, digital touchscreen, and dishwasher-safe basket.",
    features: ["5.8Qt capacity", "8 cooking presets", "Digital touchscreen", "Dishwasher-safe basket"],
    specifications: { Capacity: "5.8 Qt", Power: "1700W", Presets: "8 modes", Color: "Stainless/Black" },
    price: 89.99,
    salePrice: 74.99,
    rating: 4.8,
    reviews: 534,
    stock: 45,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "CV-HK-002",
  },
  {
    id: "p5",
    slug: "bamboo-cutting-board-set",
    name: "Bamboo Cutting Board Trio",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/bamboo-cutting-board-set-1.jpg", "/products/bamboo-cutting-board-set-2.jpg"],
    description:
      "Three nested bamboo boards with juice grooves and non-slip feet — sized for prep, serving and travel kitchens.",
    features: ["3 nested sizes", "Juice groove edges", "Non-slip silicone feet", "Knife-friendly bamboo"],
    specifications: { Material: "Organic Bamboo", Sizes: "S / M / L", Finish: "Food-safe oil", Color: "Natural" },
    price: 34.99,
    rating: 4.6,
    reviews: 141,
    stock: 80,
    featured: true,
    sku: "CV-HK-003",
  },
  // —— Bathroom ——
  {
    id: "p6",
    slug: "bath-towel-set",
    name: "Luxury Bath Towel Set",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/bath-towel-set-1.jpg", "/products/bath-towel-set-2.jpg"],
    description:
      "Six-piece premium cotton towel set including 2 bath towels, 2 hand towels, and 2 washcloths in soft neutral tones.",
    features: ["600 GSM cotton", "6-piece set", "Quick-drying weave", "Machine washable"],
    specifications: { Material: "100% Cotton", Weight: "600 GSM", Pieces: "6", Color: "Charcoal Grey" },
    price: 59.99,
    salePrice: 47.99,
    rating: 4.7,
    reviews: 298,
    stock: 90,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "CV-BA-001",
  },
  {
    id: "p7",
    slug: "linen-shower-curtain",
    name: "Washed Linen Shower Curtain",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/linen-shower-curtain-1.jpg", "/products/linen-shower-curtain-2.jpg"],
    description:
      "Breathable washed-linen shower curtain with weighted hem and brass grommets for a calm, hotel-like bath.",
    features: ["Washed linen blend", "Weighted hem", "Brass grommets", "Machine washable"],
    specifications: { Size: "72×72 in", Material: "Linen Blend", Liner: "Sold separately", Color: "Natural Ivory" },
    price: 48.99,
    salePrice: 39.99,
    rating: 4.6,
    reviews: 122,
    stock: 70,
    badge: "Sale",
    sku: "CV-BA-002",
  },
  // —— Educational Toys ——
  {
    id: "p8",
    slug: "magnetic-geography-globe",
    name: "Illuminated Magnetic Geography Globe",
    category: "Educational Toys",
    categorySlug: "educational-toys",
    images: ["/products/magnetic-geography-globe-1.jpg", "/products/magnetic-geography-globe-2.jpg"],
    description:
      "Interactive illuminated globe with magnetic country markers and a companion fact booklet for ages 6+.",
    features: ["LED illumination", "Magnetic markers", "Fact booklet included", "Stable weighted base"],
    specifications: { Diameter: "10 in", Power: "USB / 3×AA", "Age Range": "6+", Color: "Ocean Blue" },
    price: 44.99,
    rating: 4.7,
    reviews: 98,
    stock: 60,
    newArrival: true,
    sku: "CV-ET-001",
  },
  {
    id: "p9",
    slug: "coding-adventure-board",
    name: "Coding Adventure Board Game",
    category: "Educational Toys",
    categorySlug: "educational-toys",
    images: ["/products/coding-adventure-board-1.jpg", "/products/coding-adventure-board-2.jpg"],
    description:
      "Screen-free coding board game that teaches sequencing, loops and teamwork through map-based missions.",
    features: ["Screen-free coding play", "2–4 players", "Expandable mission decks", "Parent guide included"],
    specifications: { Players: "2–4", "Age Range": "7–12", Pieces: "120+", Color: "Multi" },
    price: 32.99,
    rating: 4.5,
    reviews: 76,
    stock: 85,
    sku: "CV-ET-002",
  },
  // —— Pet Supplies ——
  {
    id: "p10",
    slug: "dog-bed",
    name: "Orthopedic Dog Bed",
    category: "Pet Supplies",
    categorySlug: "pet-supplies",
    images: ["/products/dog-bed-1.jpg", "/products/dog-bed-2.jpg"],
    description:
      "Memory foam dog bed with removable washable cover and non-slip base. Supports joints for dogs of all sizes.",
    features: ["Memory foam core", "Removable washable cover", "Non-slip bottom", "Water-resistant liner"],
    specifications: { Size: "Large (36×28 in)", Material: "Memory Foam", Cover: "Plush Polyester", Color: "Grey" },
    price: 64.99,
    salePrice: 52.99,
    rating: 4.9,
    reviews: 445,
    stock: 50,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "CV-PT-001",
  },
  {
    id: "p11",
    slug: "trail-dog-harness",
    name: "Trail-Ready Dog Harness",
    category: "Pet Supplies",
    categorySlug: "pet-supplies",
    images: ["/products/trail-dog-harness-1.jpg", "/products/trail-dog-harness-2.jpg"],
    description:
      "Padded no-pull harness with reflective trim, dual leash clips and a handle for city walks or trail days.",
    features: ["No-pull front clip", "Reflective trim", "Padded chest plate", "Grab handle"],
    specifications: { Sizes: "S–XL", Material: "Nylon + Mesh", Clips: "Front + Back", Color: "Deep Sage" },
    price: 36.99,
    salePrice: 29.99,
    rating: 4.7,
    reviews: 187,
    stock: 95,
    badge: "Sale",
    sku: "CV-PT-002",
  },
  // —— Beauty ——
  {
    id: "p12",
    slug: "mineral-spf-moisturizer",
    name: "Mineral SPF 30 Daily Moisturizer",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/mineral-spf-moisturizer-1.jpg", "/products/mineral-spf-moisturizer-2.jpg"],
    description:
      "Lightweight mineral sunscreen moisturizer with zinc oxide, hyaluronic acid and a non-greasy finish for daily wear.",
    features: ["SPF 30 mineral filter", "Hyaluronic hydration", "Non-greasy finish", "Reef-conscious formula"],
    specifications: { Volume: "1.7 oz", SPF: "30", "Skin Type": "All types", "Cruelty Free": "Yes" },
    price: 28.99,
    salePrice: 22.99,
    rating: 4.6,
    reviews: 203,
    stock: 120,
    badge: "Sale",
    sku: "CV-BT-001",
  },
  {
    id: "p13",
    slug: "clay-face-mask-trio",
    name: "Clay Face Mask Trio",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/clay-face-mask-trio-1.jpg", "/products/clay-face-mask-trio-2.jpg"],
    description:
      "Three single-origin clay masks for clarifying, calming and brightening — sized for weekly rituals.",
    features: ["3 clay formulas", "Weekly ritual set", "Travel-friendly jars", "Fragrance-free options"],
    specifications: { "Set Includes": "3 × 1.5 oz", Clays: "Kaolin / Bentonite / Rhassoul", "Cruelty Free": "Yes", Color: "Natural" },
    price: 34.99,
    rating: 4.5,
    reviews: 119,
    stock: 88,
    featured: true,
    sku: "CV-BT-002",
  },
  // —— Sports & Outdoors ——
  {
    id: "p14",
    slug: "packable-daypack",
    name: "Packable Daypack 22L",
    category: "Sports & Outdoors",
    categorySlug: "sports-outdoors",
    images: ["/products/packable-daypack-1.jpg", "/products/packable-daypack-2.jpg"],
    description:
      "Lightweight 22L daypack that packs into its own pocket — water-resistant fabric, padded straps and laptop sleeve.",
    features: ["22L capacity", "Packs into pocket", "Water-resistant shell", "15\" laptop sleeve"],
    specifications: { Capacity: "22 L", Weight: "380g", Material: "Ripstop Nylon", Color: "Forest Charcoal" },
    price: 58.99,
    salePrice: 46.99,
    rating: 4.8,
    reviews: 267,
    stock: 75,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "CV-SP-001",
  },
  {
    id: "p15",
    slug: "insulated-steel-bottle",
    name: "Insulated Steel Water Bottle 32oz",
    category: "Sports & Outdoors",
    categorySlug: "sports-outdoors",
    images: ["/products/insulated-steel-bottle-1.jpg", "/products/insulated-steel-bottle-2.jpg"],
    description:
      "Double-wall vacuum bottle keeps drinks cold 24 hours or hot 12 — leak-proof lid and powder-coated grip.",
    features: ["32oz capacity", "24hr cold / 12hr hot", "Leak-proof lid", "Powder-coated grip"],
    specifications: { Capacity: "32 oz", Material: "18/8 Stainless", Lid: "Screw + straw", Color: "Terracotta" },
    price: 32.99,
    rating: 4.9,
    reviews: 401,
    stock: 140,
    featured: true,
    bestseller: true,
    sku: "CV-SP-002",
  },
  {
    id: "p16",
    slug: "yoga-mat",
    name: "Premium Non-Slip Yoga Mat",
    category: "Sports & Outdoors",
    categorySlug: "sports-outdoors",
    images: ["/products/yoga-mat-1.jpg", "/products/yoga-mat-2.jpg"],
    description:
      "Extra-thick 6mm yoga mat with alignment lines, superior grip, and carrying strap. Ideal for yoga, pilates, and stretching.",
    features: ["6mm extra cushioning", "Alignment guide lines", "Non-slip texture", "Includes carrying strap"],
    specifications: { Thickness: "6mm", Dimensions: "72×24 in", Material: "TPE", Color: "Deep Sage" },
    price: 34.99,
    rating: 4.7,
    reviews: 389,
    stock: 100,
    featured: true,
    bestseller: true,
    sku: "CV-SP-003",
  },
  {
    id: "p17",
    slug: "compact-camping-lantern",
    name: "Compact Rechargeable Camping Lantern",
    category: "Sports & Outdoors",
    categorySlug: "sports-outdoors",
    images: ["/products/compact-camping-lantern-1.jpg", "/products/compact-camping-lantern-2.jpg"],
    description:
      "USB-C rechargeable lantern with warm ambient and bright task modes, magnetic base and hang hook.",
    features: ["USB-C rechargeable", "Warm + bright modes", "Magnetic base", "Hang hook included"],
    specifications: { Lumens: "Up to 400", Runtime: "6–40 hrs", Battery: "4000mAh", Color: "Warm Sand" },
    price: 29.99,
    rating: 4.6,
    reviews: 154,
    stock: 100,
    newArrival: true,
    sku: "CV-SP-004",
  },
  // —— Workspace ——
  {
    id: "p18",
    slug: "walnut-desk-organizer",
    name: "Walnut Desk Organizer Tray",
    category: "Office Supplies",
    categorySlug: "office-supplies",
    images: ["/products/walnut-desk-organizer-1.jpg", "/products/walnut-desk-organizer-2.jpg"],
    description:
      "Solid walnut desk tray with compartments for pens, cards and devices — a calm landing zone for busy desks.",
    features: ["Solid walnut", "Multi-compartment layout", "Felt-lined base", "Cable pass-through"],
    specifications: { Dimensions: "12×8×2 in", Material: "Walnut Wood", Finish: "Natural oil", Color: "Walnut" },
    price: 42.99,
    rating: 4.7,
    reviews: 133,
    stock: 65,
    featured: true,
    bestseller: true,
    sku: "CV-OF-001",
  },
  {
    id: "p19",
    slug: "noise-focus-timer",
    name: "Analog Focus Timer",
    category: "Office Supplies",
    categorySlug: "office-supplies",
    images: ["/products/noise-focus-timer-1.jpg", "/products/noise-focus-timer-2.jpg"],
    description:
      "Mechanical focus timer with soft tick, 55-minute dial and muted sage finish — no apps, no screens.",
    features: ["55-minute dial", "Soft mechanical tick", "No batteries required", "Desk-friendly weight"],
    specifications: { Duration: "Up to 55 min", Power: "Mechanical", Diameter: "3.5 in", Color: "Deep Sage" },
    price: 24.99,
    rating: 4.4,
    reviews: 91,
    stock: 110,
    newArrival: true,
    sku: "CV-OF-002",
  },
  // —— Fashion ——
  {
    id: "p20",
    slug: "canvas-weekender-tote",
    name: "Waxed Canvas Weekender Tote",
    category: "Fashion Accessories",
    categorySlug: "fashion-accessories",
    images: ["/products/canvas-weekender-tote-1.jpg", "/products/canvas-weekender-tote-2.jpg"],
    description:
      "Water-resistant waxed canvas weekender with leather handles, zip top and a padded laptop sleeve for short trips.",
    features: ["Waxed canvas shell", "Leather handles", "Padded laptop sleeve", "Interior organizer pocket"],
    specifications: { Capacity: "~28 L", Material: "Waxed Canvas + Leather", Laptop: "Up to 15\"", Color: "Olive" },
    price: 79.99,
    rating: 4.8,
    reviews: 176,
    stock: 48,
    featured: true,
    bestseller: true,
    sku: "CV-FA-001",
  },
  {
    id: "p21",
    slug: "merino-travel-socks",
    name: "Merino Travel Socks 3-Pack",
    category: "Fashion Accessories",
    categorySlug: "fashion-accessories",
    images: ["/products/merino-travel-socks-1.jpg", "/products/merino-travel-socks-2.jpg"],
    description:
      "Cushioned merino blend socks that regulate temperature and resist odor — built for flights, trails and long days.",
    features: ["Merino wool blend", "Odor-resistant", "Cushioned sole", "3-pack set"],
    specifications: { Pack: "3 pairs", Material: "Merino Blend", Sizes: "S–XL", Color: "Assorted Neutrals" },
    price: 26.99,
    rating: 4.6,
    reviews: 148,
    stock: 160,
    sku: "CV-FA-002",
  },
  // —— Baby / Family ——
  {
    id: "p22",
    slug: "baby-monitor",
    name: "HD Video Baby Monitor",
    category: "Baby Products",
    categorySlug: "baby-products",
    images: ["/products/baby-monitor-1.jpg", "/products/baby-monitor-2.jpg"],
    description:
      "1080p HD baby monitor with night vision, two-way audio, temperature sensor, and 1000ft range for peace of mind.",
    features: ["1080p HD video", "Night vision", "Two-way audio", "Temperature sensor"],
    specifications: { Resolution: "1080p HD", Range: "1000 ft", Display: "5 inch", Color: "White" },
    price: 89.99,
    rating: 4.7,
    reviews: 267,
    stock: 35,
    sku: "CV-BB-001",
  },
  {
    id: "p23",
    slug: "collapsible-silicone-bibs",
    name: "Collapsible Silicone Bib Set",
    category: "Baby Products",
    categorySlug: "baby-products",
    images: ["/products/collapsible-silicone-bibs-1.jpg", "/products/collapsible-silicone-bibs-2.jpg"],
    description:
      "Three food-grade silicone bibs with deep catch pockets that roll flat for travel and wipe clean in seconds.",
    features: ["Food-grade silicone", "Deep catch pocket", "Rolls flat for travel", "3-pack set"],
    specifications: { Pack: "3 bibs", Material: "LFGB Silicone", Care: "Dishwasher safe", Color: "Earth Tones" },
    price: 19.99,
    rating: 4.8,
    reviews: 210,
    stock: 130,
    newArrival: true,
    sku: "CV-BB-002",
  },
  // —— Toys & Games ——
  {
    id: "p24",
    slug: "wooden-puzzle-map",
    name: "Wooden World Puzzle Map",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/wooden-puzzle-map-1.jpg", "/products/wooden-puzzle-map-2.jpg"],
    description:
      "Laser-cut wooden continent puzzle with raised borders and a reference poster — quiet focus play for ages 5+.",
    features: ["Laser-cut wood pieces", "Raised borders", "Reference poster", "Non-toxic finish"],
    specifications: { Pieces: "60", "Age Range": "5+", Material: "Birch Plywood", Color: "Natural" },
    price: 27.99,
    rating: 4.6,
    reviews: 102,
    stock: 90,
    sku: "CV-TG-001",
  },
  {
    id: "p25",
    slug: "strategy-card-game",
    name: "Weekend Strategy Card Game",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/strategy-card-game-1.jpg", "/products/strategy-card-game-2.jpg"],
    description:
      "Fast-paced strategy card game for 2–5 players with expandable decks and 20-minute rounds perfect for weekends.",
    features: ["2–5 players", "20-minute rounds", "Expandable decks", "Travel tin included"],
    specifications: { Players: "2–5", "Age Range": "10+", Cards: "110", Color: "Multi" },
    price: 22.99,
    rating: 4.5,
    reviews: 84,
    stock: 105,
    newArrival: true,
    sku: "CV-TG-002",
  },
  // —— Wellness ——
  {
    id: "p26",
    slug: "weighted-sleep-mask",
    name: "Weighted Contour Sleep Mask",
    category: "Health & Wellness",
    categorySlug: "health-wellness",
    images: ["/products/weighted-sleep-mask-1.jpg", "/products/weighted-sleep-mask-2.jpg"],
    description:
      "Gently weighted sleep mask with contoured eye cups and breathable bamboo fabric for deeper rest at home or on the road.",
    features: ["Gentle weighted beads", "Contoured eye cups", "Bamboo fabric", "Adjustable strap"],
    specifications: { Weight: "120g", Material: "Bamboo + Glass Beads", Fit: "One size", Color: "Charcoal" },
    price: 24.99,
    rating: 4.7,
    reviews: 196,
    stock: 115,
    newArrival: true,
    sku: "CV-HW-001",
  },
  {
    id: "p27",
    slug: "tea-infuser-bottle",
    name: "Glass Tea Infuser Bottle",
    category: "Health & Wellness",
    categorySlug: "health-wellness",
    images: ["/products/tea-infuser-bottle-1.jpg", "/products/tea-infuser-bottle-2.jpg"],
    description:
      "Borosilicate glass bottle with stainless infuser basket for loose-leaf tea, fruit water and daily hydration.",
    features: ["Borosilicate glass", "Stainless infuser", "Leak-resistant lid", "Fits most cup holders"],
    specifications: { Capacity: "16 oz", Material: "Glass + Steel", Infuser: "Removable", Color: "Clear/Sage" },
    price: 27.99,
    rating: 4.5,
    reviews: 138,
    stock: 92,
    sku: "CV-HW-002",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
