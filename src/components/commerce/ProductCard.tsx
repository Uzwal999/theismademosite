"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { ProductQuickViewModal } from "./ProductQuickViewModal";
import { ProductVisual } from "./ProductVisual";

type ProductCardProps = {
  product: Product;
  compact?: boolean;
};

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addItem } = useCart();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const handleQuickAdd = () => {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  };

  return (
    <>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-[#2F4A3D]/10 bg-white shadow-[0_18px_45px_rgba(47,74,61,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(47,74,61,0.16)]">
        <div className="relative">
          <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
            <ProductVisual
              product={product}
              size={compact ? "sm" : "md"}
              className="rounded-b-none border-0 shadow-none transition duration-500 group-hover:scale-[1.015]"
            />
          </Link>
          <button
            type="button"
            onClick={() => setWishlisted((current) => !current)}
            className={cn(
              "absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow-sm transition hover:scale-105",
              wishlisted ? "text-[#A46F4D]" : "text-[#2F4A3D]",
            )}
            aria-label={`Add ${product.name} to wishlist`}
          >
            <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
          </button>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-[#F8F4EC] px-3 py-1 text-xs font-semibold text-[#A46F4D]">
              {product.badge}
            </span>
            <span className="text-sm font-medium text-[#2F4A3D]">
              {product.price}
            </span>
          </div>
          <h3 className="font-serif text-2xl leading-tight text-[#222222]">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-[#222222]/65">
            {product.keyBenefit}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setIsQuickViewOpen(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#2F4A3D]/15 text-sm font-medium text-[#2F4A3D] transition hover:bg-[#F8F4EC]"
            >
              <Eye size={16} />
              View
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-medium text-white transition-all duration-300",
                added
                  ? "bg-[#A46F4D] scale-[1.02]"
                  : "bg-[#2F4A3D] hover:-translate-y-0.5 hover:bg-[#253C32]",
              )}
            >
              <ShoppingBag size={16} />
              {added ? "Added" : "Add"}
            </button>
          </div>
        </div>
      </article>
      <ProductQuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
}
