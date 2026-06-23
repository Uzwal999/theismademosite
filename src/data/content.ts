import {
  Droplets,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type TrustPoint = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export const trustPoints: TrustPoint[] = [
  {
    title: "Natural Ingredients",
    text: "Beauty essentials built around familiar botanicals and clays.",
    icon: Leaf,
  },
  {
    title: "UK-Based Brand",
    text: "A customer-focused beauty brand serving everyday UK routines.",
    icon: PackageCheck,
  },
  {
    title: "Secure Checkout",
    text: "A clear cart and checkout flow with trusted payment messaging.",
    icon: ShieldCheck,
  },
  {
    title: "Fast Delivery",
    text: "Designed around simple shopping and clear delivery messaging.",
    icon: Truck,
  },
];

export const concerns = [
  {
    title: "Dull Skin",
    text: "Fresh-looking glow essentials for simple skincare rituals.",
    recommended: "Vitamin C Serum",
    image: "/products/vitamin-c-serum.jpg",
    alt: "Vitamin C Serum for dull skin routines",
  },
  {
    title: "Dry Skin",
    text: "Creams and oils that help skin feel soft and nourished.",
    recommended: "Hemp Cream 3000mg",
    image: "/lifestyle/hemp-cream-banner.jpg",
    alt: "Hemp Cream for dry skin routines",
  },
  {
    title: "Acne-Prone Skin",
    text: "Deep-cleansing routine support with careful, balanced language.",
    recommended: "Moroccan Green Clay",
    image: "/products/moroccan-green-clay.jpg",
    alt: "Moroccan Green Clay for weekly cleansing routines",
  },
  {
    title: "Hair Nourishment",
    text: "Classic beauty oils for soft-feeling hair routines.",
    recommended: "Castor Oil",
    image: "/products/castor-oil.png",
    alt: "Castor Oil bottle for hair nourishment routines",
  },
  {
    title: "Body Care",
    text: "Everyday body essentials for smooth, comfortable skin.",
    recommended: "Argan Foot Cream",
    image: "/products/argan-foot-cream.png",
    alt: "Argan Foot Cream tube for body care routines",
  },
  {
    title: "Everyday Glow",
    text: "Low-effort staples for fresh, confident daily routines.",
    recommended: "Argan Oil",
    image: "/products/argan-oil.png",
    alt: "Argan Oil bottle for everyday glow routines",
  },
];

export const ingredientSpotlights = [
  {
    name: "Vitamin C",
    text: "Helps brighten the appearance of dull-looking skin.",
    icon: Sparkles,
    image: "/products/vitamin-c-serum.jpg",
    alt: "Vitamin C Serum bottle",
  },
  {
    name: "Moroccan Green Clay",
    text: "Perfect for deep-cleansing skincare routines.",
    icon: Leaf,
    image: "/products/moroccan-green-clay.jpg",
    alt: "Moroccan Green Clay jar",
  },
  {
    name: "Hemp Oil",
    text: "Helps nourish and soften the skin.",
    icon: Droplets,
    image: "/products/hemp-oil.jpg",
    alt: "Hemp Oil bottle",
  },
  {
    name: "Argan Oil",
    text: "A versatile beauty essential for skin, hair, and body care.",
    icon: Droplets,
    image: "/products/argan-oil.png",
    alt: "Argan Oil bottle",
  },
];

export const routineSteps = [
  {
    step: "1",
    title: "Cleanse",
    text: "Start with a fresh base.",
  },
  {
    step: "2",
    title: "Treat",
    text: "Use targeted products like Vitamin C Serum.",
  },
  {
    step: "3",
    title: "Nourish",
    text: "Lock in softness with oils and creams.",
  },
];

export const reviews = [
  {
    name: "Morning glow",
    text: "Layer Vitamin C Serum before moisturiser for a simple brightening step.",
    product: "Vitamin C Serum",
  },
  {
    name: "Weekly reset",
    text: "Use Moroccan Green Clay when your routine needs a deeper cleansing moment.",
    product: "Moroccan Green Clay",
  },
  {
    name: "Daily comfort",
    text: "Keep Hemp Cream nearby for soft-feeling body care after showering.",
    product: "Hemp Cream 3000mg",
  },
];

export const faqs = [
  {
    category: "Orders",
    items: [
      {
        question: "How do I know my order has been received?",
        answer:
          "After checkout, customers receive an on-screen order confirmation and an email receipt with the order details.",
      },
      {
        question: "Can I change my order after placing it?",
        answer:
          "Contact customer support as soon as possible. Order changes depend on whether the order has already been prepared for dispatch.",
      },
    ],
  },
  {
    category: "Delivery",
    items: [
      {
        question: "Do you deliver across the UK?",
        answer:
          "Yes. THE ISMA is designed around UK delivery, with standard delivery for everyday orders and clear tracking once dispatched.",
      },
      {
        question: "Is free delivery available?",
        answer:
          "Free standard UK delivery is available on orders over £35. Smaller orders show delivery at checkout before you confirm.",
      },
    ],
  },
  {
    category: "Returns",
    items: [
      {
        question: "Can I return a product?",
        answer:
          "Return eligibility should be listed clearly in the live policy. For beauty products, returns often depend on condition and hygiene rules.",
      },
      {
        question: "How long do refunds take?",
        answer:
          "Approved refunds are usually returned to the original payment method within 5-10 working days, depending on the payment provider.",
      },
    ],
  },
  {
    category: "Products",
    items: [
      {
        question: "Are the products suitable for daily routines?",
        answer:
          "Many THE ISMA essentials are positioned for simple everyday routines, depending on individual preference and skin tolerance.",
      },
      {
        question: "Should I patch test new products?",
        answer:
          "Patch testing is recommended before introducing a new skincare, haircare, or body care product.",
      },
    ],
  },
  {
    category: "Ingredients",
    items: [
      {
        question: "Where can I find ingredient details?",
        answer:
          "Each product page includes key ingredients, and packaging should always be checked for the full current ingredient list before use.",
      },
      {
        question: "Do you use natural ingredients?",
        answer:
          "THE ISMA focuses on natural care language and familiar beauty ingredients such as clays, oils, and botanical-led formulas.",
      },
    ],
  },
  {
    category: "Account",
    items: [
      {
        question: "Do I need an account to browse?",
        answer:
          "No. You can browse products, build your cart, and contact customer care without creating an account.",
      },
      {
        question: "Can I save favourites?",
        answer:
          "Wishlist buttons are included as a frontend interaction pattern. Persistent saved favourites would require account or browser storage work.",
      },
    ],
  },
];
