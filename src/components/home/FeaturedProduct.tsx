import { ArrowRight, Check } from "lucide-react";

import { ProductVisual } from "@/components/commerce/ProductVisual";
import { ButtonLink } from "@/components/ui/Button";
import { getProductBySlug } from "@/data/products";

const benefits = [
  "Lightweight daily care",
  "Hemp-infused formula",
  "Smooth, comforting feel",
  "Made for skin comfort",
];

export function FeaturedProduct() {
  const product = getProductBySlug("hemp-cream-3000mg");

  if (!product) {
    return null;
  }

  return (
    <section className="bg-[#F8F4EC] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="scroll-reveal order-2 lg:order-1">
          <p className="mb-3 text-sm font-semibold uppercase text-[#A46F4D]">
            Featured Product
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#222222] md:text-6xl">
            Daily Skin Comfort, Naturally
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#222222]/68">
            A hemp-infused cream designed for everyday skin care, softness, and
            comfort.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 rounded-2xl bg-white p-3"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2F4A3D] text-white">
                  <Check size={16} />
                </span>
                <span className="text-sm font-medium text-[#222222]">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
          <ButtonLink href="/products/hemp-cream-3000mg" className="mt-8">
            View Hemp Cream
            <ArrowRight size={18} />
          </ButtonLink>
        </div>
        <div className="scroll-reveal order-1 lg:order-2">
          <ProductVisual product={product} size="lg" className="float-slow" />
        </div>
      </div>
    </section>
  );
}
