"use client";

import { useState } from "react";

import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { ProductVisual } from "./ProductVisual";

type ProductGalleryProps = {
  product: Product;
};

export function ProductGallery({ product }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const gallery = [
    { label: "Product", product },
    ...(product.galleryImages ?? []).map((item) => ({
      label: item.label,
      product: {
        ...product,
        image: item.image,
        alt: item.alt,
      },
    })),
  ];
  const activeItem = gallery[active] ?? gallery[0];

  return (
    <div>
      <div className="group overflow-hidden rounded-[2rem]">
        <ProductVisual
          product={activeItem.product}
          size="lg"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div
        className="mt-4 grid gap-3"
        style={{
          gridTemplateColumns: `repeat(${Math.min(gallery.length, 3)}, minmax(0, 1fr))`,
        }}
      >
        {gallery.map((item, index) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              "rounded-2xl border p-1 text-left transition",
              active === index
                ? "border-[#2F4A3D] bg-[#F8F4EC]"
                : "border-[#2F4A3D]/10 bg-white hover:border-[#2F4A3D]/35",
            )}
          >
            <ProductVisual
              product={item.product}
              size="sm"
              className="h-24 rounded-xl shadow-none"
            />
            <span className="mt-2 block px-2 pb-1 text-xs font-medium text-[#222222]/70">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
