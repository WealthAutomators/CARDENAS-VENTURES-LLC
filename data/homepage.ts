import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "THE EVERYDAY,\nEXPLORED.",
    description:
      "Discover useful products, fresh ideas and everyday upgrades for wherever life takes you.",
    ctaText: "EXPLORE THE COLLECTION",
    ctaLink: "/shop",
    secondaryCtaText: "SHOP NEW ARRIVALS",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroSupportCards = [
  {
    id: "1",
    label: "TRAVEL",
    title: "TRAVEL READY",
    description: "Pack lighter, move easier.",
    image: "/banners/promo-1.jpg",
    href: "/shop?search=travel",
  },
  {
    id: "2",
    label: "OUTDOOR",
    title: "EVERYDAY OUTDOORS",
    description: "Gear for open-air days.",
    image: "/categories/sports-outdoors.jpg",
    href: "/categories/sports-outdoors",
  },
  {
    id: "3",
    label: "HOME",
    title: "HOME BASE",
    description: "Useful finds for living well.",
    image: "/banners/about.jpg",
    href: "/categories/home-kitchen",
  },
] as const;

export const lifestyleDestinations = [
  {
    id: "1",
    title: "AT HOME",
    description: "Comfortable upgrades for daily living.",
    image: "/banners/about.jpg",
    href: "/categories/home-kitchen",
    size: "large" as const,
  },
  {
    id: "2",
    title: "ON THE ROAD",
    description: "Pack-ready essentials for the next trip.",
    image: "/banners/promo-1.jpg",
    href: "/shop?search=travel",
    size: "medium" as const,
  },
  {
    id: "3",
    title: "OUTSIDE",
    description: "Practical gear for open air and trails.",
    image: "/categories/sports-outdoors.jpg",
    href: "/categories/sports-outdoors",
    size: "medium" as const,
  },
  {
    id: "4",
    title: "AT WORK",
    description: "Desk tools that keep focus clear.",
    image: "/categories/office-supplies.jpg",
    href: "/categories/office-supplies",
    size: "small" as const,
  },
  {
    id: "5",
    title: "FOR THE WEEKEND",
    description: "Leisure finds for slower days.",
    image: "/banners/featured.jpg",
    href: "/shop",
    size: "small" as const,
  },
] as const;

export interface ExploreCategoryTile {
  slug: string;
  size: "large" | "medium" | "small";
  descriptor: string;
  labelOverride?: string;
  href?: string;
}

export const exploreCategoryLayout: ExploreCategoryTile[] = [
  { slug: "home-kitchen", size: "large" as const, descriptor: "Living spaces, made better" },
  { slug: "electronics", size: "medium" as const, descriptor: "Tech that earns its place" },
  { slug: "sports-outdoors", size: "medium" as const, descriptor: "Ready for open air", labelOverride: "Sports" },
  { slug: "bathroom", size: "small" as const, descriptor: "Calm daily rituals" },
  { slug: "beauty", size: "small" as const, descriptor: "Simple elevated care" },
  { slug: "office-supplies", size: "small" as const, descriptor: "Clear-minded desks", labelOverride: "Workspace" },
  { slug: "baby-products", size: "small" as const, descriptor: "Thoughtful family finds", labelOverride: "Family" },
  { slug: "sports-outdoors", size: "small" as const, descriptor: "Movement outdoors", labelOverride: "Outdoor", href: "/categories/sports-outdoors" },
  { slug: "fashion-accessories", size: "small" as const, descriptor: "Pack-ready style", labelOverride: "Travel", href: "/shop?search=travel" },
  { slug: "pet-supplies", size: "small" as const, descriptor: "Comfort for companions", labelOverride: "Pets" },
  { slug: "toys-games", size: "small" as const, descriptor: "Play worth gathering for" },
  { slug: "health-wellness", size: "small" as const, descriptor: "Feel-good upgrades", labelOverride: "Wellness" },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "compass",
    title: "Thoughtful Selection",
    description: "Curated products chosen for usefulness, quality and lasting value.",
  },
  {
    id: "2",
    icon: "tag",
    title: "Everyday Value",
    description: "Fair pricing on finds that earn a place in daily life.",
  },
  {
    id: "3",
    icon: "bag",
    title: "Easy Shopping",
    description: "Clear browsing, simple checkout and reliable order tracking.",
  },
  {
    id: "4",
    icon: "spark",
    title: "Fresh Finds",
    description: "New arrivals and seasonal edits added regularly.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "cast-iron-skillet-set",
  "packable-daypack",
  "linen-shower-curtain",
  "trail-dog-harness",
  "air-fryer",
  "mineral-spf-moisturizer",
] as const;

export const homepageBestsellerSlugs = [
  "insulated-steel-bottle",
  "air-fryer",
  "walnut-desk-organizer",
  "yoga-mat",
  "canvas-weekender-tote",
  "bath-towel-set",
  "dog-bed",
  "portable-solar-bank",
] as const;

export const homepageFeaturedSlugs = [
  "packable-daypack",
  "cast-iron-skillet-set",
  "insulated-steel-bottle",
  "walnut-desk-organizer",
  "canvas-weekender-tote",
  "clay-face-mask-trio",
] as const;

export const homepageEditSlugs = [
  "packable-daypack",
  "cast-iron-skillet-set",
  "insulated-steel-bottle",
  "walnut-desk-organizer",
] as const;

export const homepageNewArrivalSlugs = [
  "compact-camping-lantern",
  "magnetic-geography-globe",
  "weighted-sleep-mask",
  "collapsible-silicone-bibs",
  "noise-focus-timer",
  "strategy-card-game",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Wherever Life Takes You",
  description:
    "From home base to open road — useful products selected for real life, not just display shelves.",
  buttonText: "Shop the Edit",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "WHY SHOP CARDENAS?",
  description:
    "CARDENAS VENTURES LLC brings together practical finds, everyday upgrades and products worth a closer look — for home, travel, work and the outdoors.",
  checklist: [
    "Thoughtful selection across 12+ categories",
    "Everyday value without cutting corners",
    "Easy shopping from browse to checkout",
    "Fresh finds added throughout the season",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "THE CARDENAS EDIT",
  description:
    "A considered mix of practical finds, everyday upgrades and products worth taking a closer look at.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home-kitchen" },
  { label: "Outdoor", slug: "sports-outdoors" },
  { label: "Tech", slug: "electronics" },
  { label: "Wellness", slug: "health-wellness" },
];

export const newsletter = {
  title: "COME ALONG FOR THE FIND.",
  description: "Fresh arrivals, useful discoveries and deals worth knowing about.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
