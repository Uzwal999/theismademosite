"use client";

import Link from "next/link";
import { Heart, ShoppingBag, X } from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { Button, ButtonLink } from "@/components/ui/Button";
import type { Product } from "@/data/products";
import { ProductVisual } from "./ProductVisual";

type ProductQuickViewModalProps = {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
};

export function ProductQuickViewModal({
  product,
  isOpen,
  onClose,
}: ProductQuickViewModalProps) {
  const { addItem } = useCart();

  if (!product) {
    return null;
  }

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-[#222222]/35 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 rounded-[2rem] bg-white shadow-[0_30px_90px_rgba(34,34,34,0.24)] transition-all duration-300 md:grid md:grid-cols-[0.9fr_1.1fr] ${
          isOpen
            ? "-translate-y-1/2 scale-100 opacity-100"
            : "pointer-events-none -translate-y-[45%] scale-95 opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} quick view`}
      >
        <button
          type="button"
          className="absolute right-4 top-4 z-10 rounded-full bg-white/85 p-2 text-[#222222] shadow-sm transition hover:bg-[#F8F4EC]"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <X size={20} />
        </button>
        <ProductVisual product={product} size="lg" className="min-h-80 rounded-b-none md:rounded-r-none md:rounded-b-[2rem]" />
        <div className="p-6 md:p-9">
          <span className="inline-flex rounded-full bg-[#F8F4EC] px-3 py-1 text-xs font-semibold text-[#A46F4D]">
            {product.badge}
          </span>
          <h3 className="mt-4 font-serif text-3xl leading-tight text-[#222222] md:text-4xl">
            {product.name}
          </h3>
          <p className="mt-3 text-base leading-7 text-[#222222]/68">
            {product.shortDescription}
          </p>
          <p className="mt-4 font-serif text-3xl text-[#2F4A3D]">
            {product.price}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {product.concerns.slice(0, 3).map((concern) => (
              <span
                key={concern}
                className="rounded-full border border-[#2F4A3D]/15 px-3 py-1 text-xs text-[#222222]/65"
              >
                {concern}
              </span>
            ))}
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <Button
              type="button"
              onClick={() => addItem(product)}
              className="w-full"
            >
              <ShoppingBag size={17} />
              Quick Add
            </Button>
            <ButtonLink
              href={`/products/${product.slug}`}
              variant="outline"
              className="w-full"
              onClick={onClose}
            >
              View Product
            </ButtonLink>
          </div>
          <button
            type="button"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#2F4A3D] hover:text-[#A46F4D]"
          >
            <Heart size={17} />
            Add to wishlist
          </button>
          <p className="mt-7 border-t border-[#2F4A3D]/10 pt-5 text-xs leading-5 text-[#222222]/55">
            Patch test new beauty products before first use and check packaging
            for the full current ingredient list.
          </p>
          <Link
            href="/faq"
            className="mt-4 inline-flex text-sm font-medium text-[#A46F4D] underline-offset-4 hover:underline"
            onClick={onClose}
          >
            Read product FAQs
          </Link>
        </div>
      </div>
    </>
  );
}
