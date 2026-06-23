"use client";

import { useMemo, useState } from "react";
import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { ProductCard } from "@/components/commerce/ProductCard";
import { ProductGallery } from "@/components/commerce/ProductGallery";
import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product } from "@/data/products";
import { getRelatedProducts } from "@/data/products";

const usageByCategory: Record<Product["category"], string> = {
  Skincare:
    "Apply to clean skin as part of your usual routine. Start slowly, patch test before first use, and use SPF during the daytime when using active skincare.",
  Haircare:
    "Warm a small amount between your palms, smooth through lengths or targeted areas, and wash hands after use. Use sparingly and build as needed.",
  "Body Care":
    "Massage into clean, dry skin until absorbed. Reapply to dry areas when your skin needs extra comfort.",
  "Personal Care":
    "Use only as directed on clean, dry skin. Patch test first and avoid irritated, broken, or recently treated skin.",
};

const productHighlights: Record<string, string[]> = {
  "vitamin-c-serum": [
    "Brightens appearance",
    "Lightweight feel",
    "Daily glow step",
    "Layers easily",
  ],
  "moroccan-green-clay": [
    "Weekly cleanse",
    "Mineral-rich clay",
    "Fresh-feeling skin",
    "Single-ingredient care",
  ],
  "hemp-cream-3000mg": [
    "Comforting texture",
    "Hemp-infused",
    "Body care staple",
    "Soft-feeling skin",
  ],
};

function buildProductSections(product: Product) {
  const bestFor = product.concerns
    .filter((concern) => concern !== product.category)
    .join(", ");

  return [
    {
      question: "Why You'll Love It",
      answer: `${product.shortDescription} ${product.keyBenefit}`,
    },
    {
      question: "Key Ingredients",
      answer: `${product.ingredients.join(", ")}. Check product packaging for the full current ingredient list before use.`,
    },
    {
      question: "How to Use",
      answer: usageByCategory[product.category],
    },
    {
      question: "Best For",
      answer: bestFor || product.category,
    },
    {
      question: "Delivery and Returns",
      answer:
        "Free standard UK delivery is available on orders over £35. Unopened products can be returned within 14 days in line with hygiene and returns guidance.",
    },
  ];
}

type ProductPageClientProps = {
  product: Product;
};

export function ProductPageClient({ product }: ProductPageClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const { addItem } = useCart();

  const relatedProducts = useMemo(() => getRelatedProducts(product), [product]);
  const isVitaminC = product.slug === "vitamin-c-serum";
  const benefits = productHighlights[product.slug] ?? product.concerns.slice(0, 4);
  const productSections = useMemo(() => buildProductSections(product), [product]);

  return (
    <div className="bg-[#F8F4EC] pb-24 md:pb-0">
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
        <ProductGallery product={product} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] border border-[#2F4A3D]/10 bg-white p-6 shadow-[0_24px_70px_rgba(47,74,61,0.12)] md:p-8">
            <span className="inline-flex rounded-full bg-[#F8F4EC] px-3 py-1 text-xs font-semibold text-[#A46F4D]">
              {product.badge}
            </span>
            <h1 className="mt-4 font-serif text-5xl leading-tight text-[#222222] md:text-6xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg leading-8 text-[#222222]/70">
              {isVitaminC
                ? "Brightening facial serum for a fresh, radiant-looking glow."
                : product.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <p className="font-serif text-4xl text-[#2F4A3D]">
                {product.price}
              </p>
              <div
                className="inline-flex items-center gap-2 rounded-full bg-[#F8F4EC] px-3 py-2 text-[#A46F4D]"
                aria-label="Top-rated routine pick"
              >
                <Sparkles size={16} />
                <span className="text-sm font-medium text-[#222222]/64">
                  Top routine pick
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="rounded-full border border-[#2F4A3D]/12 bg-[#F8F4EC] px-3 py-2 text-xs font-medium text-[#2F4A3D]"
                >
                  {benefit}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-[#2F4A3D]/15 bg-[#F8F4EC]">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="p-3 text-[#2F4A3D]"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-10 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="p-3 text-[#2F4A3D]"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
              <Button
                type="button"
                className="min-w-44 flex-1"
                onClick={() => addItem(product, quantity)}
              >
                <ShoppingBag size={18} />
                Add to Cart
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="min-w-36 flex-1"
                onClick={() => addItem(product, quantity)}
              >
                Buy Now
              </Button>
              <button
                type="button"
                onClick={() => setWishlisted((current) => !current)}
                className="grid h-12 w-12 place-items-center rounded-full border border-[#2F4A3D]/15 text-[#2F4A3D] transition hover:bg-[#F8F4EC]"
                aria-label="Add to wishlist"
              >
                <Heart size={19} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#F8F4EC] p-4 text-sm leading-6 text-[#222222]/68">
              <ShieldCheck className="shrink-0 text-[#2F4A3D]" size={20} />
              Secure checkout, clear delivery options, and simple returns
              guidance before you place your order.
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-[#A46F4D]">
            Product Details
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#222222]">
            Everything for a confident routine
          </h2>
          <p className="mt-4 text-base leading-8 text-[#222222]/68">
            Clear product storytelling keeps benefits easy to understand without
            overpromising.
          </p>
        </div>
        <FAQAccordion items={productSections} />
      </section>

      {relatedProducts.length > 0 ? (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Related Routine Essentials"
              text="Pair with complementary skincare, haircare, and body care products."
            />
            <div className="mt-10 flex gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
              {relatedProducts.map((related) => (
                <div key={related.id} className="min-w-[280px] lg:min-w-0">
                  <ProductCard product={related} compact />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#2F4A3D]/10 bg-white/95 p-3 shadow-[0_-12px_30px_rgba(47,74,61,0.1)] backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#222222]">
              {product.name}
            </p>
            <p className="text-sm text-[#2F4A3D]">{product.price}</p>
          </div>
          <Button
            type="button"
            className="h-11 px-5"
            onClick={() => addItem(product, quantity)}
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
