import Image from "next/image";

import type { Product } from "@/data/products";
import { cn, publicAsset } from "@/lib/utils";

type ProductVisualProps = {
  product: Product;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "h-40",
  md: "h-64",
  lg: "h-[360px] md:h-[460px]",
};

export function ProductVisual({
  product,
  size = "md",
  className,
}: ProductVisualProps) {
  if (product.image) {
    return (
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-[2rem] border border-[#2F4A3D]/10 bg-white shadow-[0_24px_70px_rgba(47,74,61,0.14)]",
          sizes[size],
          className,
        )}
      >
        <Image
          src={publicAsset(product.image)}
          alt={product.alt}
          fill
          sizes={
            size === "lg"
              ? "(min-width: 1024px) 50vw, 100vw"
              : "(min-width: 1024px) 25vw, 50vw"
          }
          className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span
          className="absolute left-5 top-5 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-sm"
          style={{ backgroundColor: product.colorway.accent }}
        >
          {product.badge}
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={product.alt}
      className={cn(
        "relative isolate overflow-hidden rounded-[2rem] border border-white/70 bg-[#F8F4EC] shadow-[0_24px_70px_rgba(47,74,61,0.14)]",
        sizes[size],
        className,
      )}
      style={{
        background: `linear-gradient(145deg, ${product.colorway.from} 0%, ${product.colorway.to} 48%, #ffffff 78%, #F8F4EC 100%)`,
      }}
    >
      <div className="absolute inset-0 texture-bg opacity-70" />
      <div
        className="absolute -left-16 top-10 h-20 w-[58%] -rotate-12 opacity-35"
        style={{ backgroundColor: product.colorway.accent }}
      />
      <div
        className="absolute bottom-12 right-[-10%] h-24 w-[54%] rotate-12 opacity-30"
        style={{ backgroundColor: product.colorway.from }}
      />
      <div className="absolute left-1/2 top-1/2 h-[68%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-t-[3rem] rounded-b-[1.5rem] bg-white/92 shadow-[0_30px_50px_rgba(34,34,34,0.14)]">
        <div
          className="absolute left-1/2 top-[-11%] h-[16%] w-[56%] -translate-x-1/2 rounded-t-xl rounded-b-md"
          style={{ backgroundColor: product.colorway.accent }}
        />
        <div
          className="absolute left-1/2 top-[17%] h-[58%] w-[72%] -translate-x-1/2 rounded-[1.4rem] px-2 py-5 text-center"
          style={{
            background: `linear-gradient(160deg, ${product.colorway.from}, ${product.colorway.to})`,
          }}
        >
          <span className="block text-[10px] font-semibold uppercase text-[#222222]/65">
            THE ISMA
          </span>
          <span className="mt-4 block text-sm font-semibold leading-5 text-[#222222]">
            {product.name}
          </span>
        </div>
      </div>
      <span
        className="absolute left-5 top-5 rounded-full px-3 py-1 text-xs font-semibold text-white"
        style={{ backgroundColor: product.colorway.accent }}
      >
        {product.badge}
      </span>
    </div>
  );
}
