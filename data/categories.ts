import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Practical tech for home, travel and everyday life.",
    productCount: 2,
  },
  {
    id: "2",
    slug: "home-kitchen",
    name: "Home & Kitchen",
    image: "/categories/home-kitchen.jpg",
    description: "Tools and pieces that make home feel considered.",
    productCount: 3,
  },
  {
    id: "3",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Clean, calm essentials for daily routines.",
    productCount: 2,
  },
  {
    id: "4",
    slug: "educational-toys",
    name: "Educational Toys",
    image: "/categories/educational-toys.jpg",
    description: "Curious play that builds real skills.",
    productCount: 2,
  },
  {
    id: "5",
    slug: "pet-supplies",
    name: "Pet Supplies",
    image: "/categories/pet-supplies.jpg",
    description: "Comfort and gear for life with pets.",
    productCount: 2,
  },
  {
    id: "6",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Simple rituals with elevated formulas.",
    productCount: 2,
  },
  {
    id: "7",
    slug: "sports-outdoors",
    name: "Sports & Outdoor",
    image: "/categories/sports-outdoors.jpg",
    description: "Ready-for-anything gear for movement outdoors.",
    productCount: 3,
  },
  {
    id: "8",
    slug: "office-supplies",
    name: "Workspace",
    image: "/categories/office-supplies.jpg",
    description: "Desk tools that keep focus clear.",
    productCount: 2,
  },
  {
    id: "9",
    slug: "fashion-accessories",
    name: "Fashion",
    image: "/categories/fashion-accessories.jpg",
    description: "Travel-ready accessories with lasting style.",
    productCount: 2,
  },
  {
    id: "10",
    slug: "baby-products",
    name: "Family",
    image: "/categories/baby-products.jpg",
    description: "Thoughtful finds for little ones and parents.",
    productCount: 2,
  },
  {
    id: "11",
    slug: "toys-games",
    name: "Toys & Games",
    image: "/categories/toys-games.jpg",
    description: "Play that brings everyone to the table.",
    productCount: 2,
  },
  {
    id: "12",
    slug: "health-wellness",
    name: "Wellness",
    image: "/categories/health-wellness.jpg",
    description: "Small upgrades that support how you feel.",
    productCount: 2,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
