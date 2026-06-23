export type ProductBadge =
  | "Best Seller"
  | "New"
  | "Natural Care"
  | "Daily Essential";

export type ProductCategory =
  | "Skincare"
  | "Haircare"
  | "Body Care"
  | "Personal Care";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: string;
  priceValue: number;
  shortDescription: string;
  keyBenefit: string;
  ingredients: string[];
  concerns: string[];
  badge: ProductBadge;
  image?: string;
  alt: string;
  galleryImages?: Array<{
    label: string;
    image: string;
    alt: string;
  }>;
  colorway: {
    from: string;
    to: string;
    accent: string;
  };
};

export const products: Product[] = [
  {
    id: "vitamin-c-serum",
    slug: "vitamin-c-serum",
    name: "Vitamin C Serum",
    category: "Skincare",
    price: "£18.00",
    priceValue: 18,
    shortDescription:
      "Brightening facial serum for a fresh, radiant-looking glow.",
    keyBenefit: "Helps brighten the appearance of dull-looking skin.",
    ingredients: ["Vitamin C", "Aloe Vera", "Jojoba Oil", "Vitamin E"],
    concerns: ["Dull Skin", "Everyday Glow", "Skincare"],
    badge: "Best Seller",
    image: "/products/vitamin-c-serum.jpg",
    alt: "THE ISMA Vitamin C Serum bottle",
    colorway: {
      from: "#F7D793",
      to: "#F8F4EC",
      accent: "#A46F4D",
    },
  },
  {
    id: "moroccan-green-clay",
    slug: "moroccan-green-clay",
    name: "Moroccan Green Clay",
    category: "Skincare",
    price: "£12.00",
    priceValue: 12,
    shortDescription: "A deep-cleansing skincare routine essential.",
    keyBenefit: "Perfect for weekly deep-cleansing beauty rituals.",
    ingredients: ["Moroccan Green Clay"],
    concerns: ["Dull Skin", "Acne-Prone Skin", "Skincare"],
    badge: "Natural Care",
    image: "/products/moroccan-green-clay.jpg",
    alt: "THE ISMA Moroccan Green Clay jar",
    colorway: {
      from: "#9BAF92",
      to: "#F8F4EC",
      accent: "#2F4A3D",
    },
  },
  {
    id: "hemp-cream-3000mg",
    slug: "hemp-cream-3000mg",
    name: "Hemp Cream 3000mg",
    category: "Body Care",
    price: "£22.00",
    priceValue: 22,
    shortDescription: "Hemp-infused cream for everyday skin comfort.",
    keyBenefit: "Helps skin feel soft, nourished, and comfortable.",
    ingredients: ["Hemp Seed Oil", "Shea Butter", "Vitamin E", "Aloe Vera"],
    concerns: ["Dry Skin", "Body Care", "Everyday Glow"],
    badge: "Best Seller",
    image: "/lifestyle/hemp-cream-banner.jpg",
    alt: "THE ISMA Hemp Cream 3000mg tub",
    galleryImages: [
      {
        label: "Lifestyle",
        image: "/lifestyle/hemp-cream-model.jpg",
        alt: "THE ISMA Hemp Cream lifestyle skincare image",
      },
      {
        label: "Product",
        image: "/lifestyle/hemp-cream-banner.jpg",
        alt: "THE ISMA Hemp Cream product banner",
      },
    ],
    colorway: {
      from: "#8FA88C",
      to: "#E8DDCA",
      accent: "#2F4A3D",
    },
  },
  {
    id: "hemp-oil",
    slug: "hemp-oil",
    name: "Hemp Oil",
    category: "Body Care",
    price: "£16.00",
    priceValue: 16,
    shortDescription: "A nourishing oil for simple skin and body routines.",
    keyBenefit: "Helps nourish and soften the skin.",
    ingredients: ["Hemp Seed Oil"],
    concerns: ["Dry Skin", "Body Care", "Natural Oils"],
    badge: "Daily Essential",
    image: "/products/hemp-oil.jpg",
    alt: "THE ISMA Hemp Oil bottle",
    colorway: {
      from: "#6E8A63",
      to: "#F8F4EC",
      accent: "#2F4A3D",
    },
  },
  {
    id: "argan-foot-cream",
    slug: "argan-foot-cream",
    name: "Argan Foot Cream",
    category: "Body Care",
    price: "£14.00",
    priceValue: 14,
    shortDescription: "A rich foot cream for soft-feeling daily care.",
    keyBenefit: "Helps leave feet feeling smooth and nourished.",
    ingredients: ["Argan Oil", "Shea Butter", "Glycerin", "Vitamin E"],
    concerns: ["Dry Skin", "Body Care"],
    badge: "Daily Essential",
    image: "/products/argan-foot-cream.png",
    alt: "THE ISMA Argan Foot Cream tube",
    colorway: {
      from: "#D9C4A3",
      to: "#FFFFFF",
      accent: "#A46F4D",
    },
  },
  {
    id: "castor-oil",
    slug: "castor-oil",
    name: "Castor Oil",
    category: "Haircare",
    price: "£13.00",
    priceValue: 13,
    shortDescription: "A classic oil for hair and beauty routines.",
    keyBenefit: "Supports a soft, nourished feel for hair and skin.",
    ingredients: ["Castor Oil"],
    concerns: ["Hair Nourishment", "Natural Oils", "Haircare"],
    badge: "Natural Care",
    image: "/products/castor-oil.png",
    alt: "THE ISMA Castor Oil bottle",
    colorway: {
      from: "#C5B38B",
      to: "#F8F4EC",
      accent: "#6B5638",
    },
  },
  {
    id: "argan-oil",
    slug: "argan-oil",
    name: "Argan Oil",
    category: "Haircare",
    price: "£17.00",
    priceValue: 17,
    shortDescription: "A versatile oil for skin, hair, and body care.",
    keyBenefit: "A softening everyday beauty essential.",
    ingredients: ["Argan Oil"],
    concerns: ["Hair Nourishment", "Dry Skin", "Natural Oils"],
    badge: "Natural Care",
    image: "/products/argan-oil.png",
    alt: "THE ISMA Argan Oil bottle",
    colorway: {
      from: "#DCA35E",
      to: "#F8F4EC",
      accent: "#A46F4D",
    },
  },
  {
    id: "hard-wax-beads",
    slug: "hard-wax-beads",
    name: "Hard Wax Beads",
    category: "Personal Care",
    price: "£11.00",
    priceValue: 11,
    shortDescription: "At-home personal care beads for smooth routines.",
    keyBenefit: "Made for convenient personal care moments.",
    ingredients: ["Rosin", "Beeswax", "Mineral Oil"],
    concerns: ["Personal Care", "Body Care"],
    badge: "New",
    image: "/products/hard-wax-beads.png",
    alt: "THE ISMA Hard Wax Beads pouch",
    colorway: {
      from: "#E1A594",
      to: "#F8F4EC",
      accent: "#A46F4D",
    },
  },
  {
    id: "ghassoul-powder-moroccan-clay",
    slug: "ghassoul-powder-moroccan-clay",
    name: "Ghassoul Powder Moroccan Clay",
    category: "Skincare",
    price: "£12.00",
    priceValue: 12,
    shortDescription: "A Moroccan lava clay powder for weekly mask rituals.",
    keyBenefit: "Helps skin and hair feel deeply cleansed and refreshed.",
    ingredients: ["Moroccan Lava Clay"],
    concerns: ["Dull Skin", "Acne-Prone Skin", "Hair Nourishment", "Skincare"],
    badge: "Natural Care",
    image: "/products/ghassoul-powder-moroccan-clay.jpg",
    alt: "THE ISMA Ghassoul Powder Moroccan Clay sachet",
    colorway: {
      from: "#D9C4A3",
      to: "#F8F4EC",
      accent: "#A46F4D",
    },
  },
  {
    id: "white-clay",
    slug: "white-clay",
    name: "White Clay",
    category: "Skincare",
    price: "£10.00",
    priceValue: 10,
    shortDescription: "A gentle clay powder for soft-feeling mask routines.",
    keyBenefit: "Helps refresh skin with a simple mineral clay ritual.",
    ingredients: ["White Kaolin Clay"],
    concerns: ["Dull Skin", "Acne-Prone Skin", "Skincare"],
    badge: "New",
    image: "/products/white-clay.jpg",
    alt: "THE ISMA White Clay sachet",
    colorway: {
      from: "#D6D1C5",
      to: "#FFFFFF",
      accent: "#777777",
    },
  },
];

export const bestSellers = products.filter((product) =>
  ["vitamin-c-serum", "moroccan-green-clay", "hemp-cream-3000mg", "argan-foot-cream"].includes(
    product.id,
  ),
);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product) {
  return products
    .filter(
      (candidate) =>
        candidate.id !== product.id &&
        (candidate.category === product.category ||
          candidate.concerns.some((concern) => product.concerns.includes(concern))),
    )
    .slice(0, 4);
}
