import { ArrowRight, Leaf, Sparkles } from "lucide-react";

import { ProductVisual } from "@/components/commerce/ProductVisual";
import { ButtonLink } from "@/components/ui/Button";
import { bestSellers, getProductBySlug } from "@/data/products";

export function HeroSection() {
  const vitaminC = getProductBySlug("vitamin-c-serum") ?? bestSellers[0];
  const clay = getProductBySlug("moroccan-green-clay") ?? bestSellers[1];
  const hemp = getProductBySlug("hemp-cream-3000mg") ?? bestSellers[2];

  return (
    <section className="relative isolate overflow-hidden bg-[#F8F4EC]">
      <div className="absolute inset-0 texture-bg opacity-70" />
      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <div className="relative z-10 animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-medium text-[#2F4A3D] shadow-sm">
            <Sparkles size={16} />
            UK beauty essentials for everyday confidence
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] text-[#222222] md:text-7xl">
            Glow Naturally, Every Day
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#222222]/70">
            Discover skincare, haircare, and beauty essentials made for simple
            routines, natural care, and everyday confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/shop?filter=Best%20Sellers" size="lg">
              Shop Best Sellers
              <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink href="/shop?category=Skincare" variant="outline" size="lg">
              Explore Skincare
            </ButtonLink>
          </div>
        </div>

        <div className="relative z-10 h-[520px] animate-fade-up-delay md:h-[620px]">
          <div className="absolute left-[12%] top-[8%] z-20 w-[52%] transition duration-500 hover:-translate-y-2 hover:rotate-1">
            <ProductVisual product={vitaminC} size="md" className="float-slow" />
          </div>
          <div className="absolute right-[4%] top-[24%] z-10 w-[48%] transition duration-500 hover:-translate-y-2 hover:-rotate-1">
            <ProductVisual product={hemp} size="md" className="float-medium" />
          </div>
          <div className="absolute bottom-[2%] left-[28%] z-30 w-[45%] transition duration-500 hover:-translate-y-2">
            <ProductVisual product={clay} size="sm" className="h-60 float-slow" />
          </div>

          <span className="absolute right-[22%] top-[4%] z-30 grid h-16 w-16 place-items-center rounded-full bg-white text-[#2F4A3D] shadow-[0_18px_45px_rgba(47,74,61,0.15)] float-medium">
            <Leaf size={26} />
          </span>
          <span className="absolute bottom-[20%] left-[4%] z-30 rounded-full bg-[#A46F4D] px-4 py-2 text-sm font-medium text-white shadow-lg float-slow">
            Clay
          </span>
          <span className="absolute right-[6%] bottom-[13%] z-30 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#2F4A3D] shadow-lg float-medium">
            Serum drop
          </span>
          <span className="absolute left-[2%] top-[32%] z-30 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#A46F4D] shadow-lg float-slow">
            Cream swirl
          </span>
        </div>
      </div>
    </section>
  );
}
