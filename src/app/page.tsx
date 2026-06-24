import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/commerce/ProductCard";
import { HeroSection } from "@/components/home/HeroSection";
import { ConcernCard } from "@/components/home/ConcernCard";
import { FeaturedProduct } from "@/components/home/FeaturedProduct";
import { IngredientCard } from "@/components/home/IngredientCard";
import { ReviewCard } from "@/components/home/ReviewCard";
import { RoutineBuilder } from "@/components/home/RoutineBuilder";
import { TrustBar } from "@/components/home/TrustBar";
import { NewsletterSignup } from "@/components/layout/NewsletterSignup";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publicAsset } from "@/lib/utils";
import {
  concerns,
  ingredientSpotlights,
  reviews,
} from "@/data/content";
import { bestSellers } from "@/data/products";

export const metadata: Metadata = {
  title: {
    absolute: "THE ISMA | Natural Beauty Essentials",
  },
  description:
    "Discover skincare, haircare, and beauty essentials made for simple routines, natural care, and everyday confidence.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />

      <section className="bg-[#F8F4EC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Best Sellers"
              title="Loved essentials for simple routines"
              text="Start with customer-friendly beauty staples across skincare and body care."
              className="mx-0"
            />
            <ButtonLink href="/shop?filter=Best%20Sellers" variant="outline">
              Shop all best sellers
              <ArrowRight size={17} />
            </ButtonLink>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Shop by Your Beauty Need"
            text="Find simple products for your skin, hair, and body routine."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {concerns.map((concern) => (
              <ConcernCard key={concern.title} {...concern} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F8F4EC] py-20">
        <div className="absolute inset-0 texture-bg opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ingredient Spotlight"
            title="Powered by Natural Ingredients"
            text="A soft, trustworthy ingredient story that keeps beauty benefits clear and realistic."
          />
          <div className="mt-12 flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
            {ingredientSpotlights.map((ingredient) => (
              <IngredientCard key={ingredient.name} {...ingredient} />
            ))}
          </div>
        </div>
      </section>

      <RoutineBuilder />
      <FeaturedProduct />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Routine Notes"
            title="Simple ways to use your essentials"
            text="Practical product guidance for brightening, cleansing, and daily body care routines."
          />
          <div className="mt-12 flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
            {reviews.map((review) => (
              <ReviewCard key={review.text} {...review} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F4EC] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div className="scroll-reveal rounded-[2rem] bg-[#2F4A3D] p-8 text-white md:p-12">
            <p className="text-sm font-semibold uppercase text-[#D9C4A3]">
              About THE ISMA
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Everyday beauty, made calmer and clearer
            </h2>
            <p className="mt-5 text-base leading-8 text-white/74">
              THE ISMA is a UK-based beauty brand offering skincare, haircare,
              and personal care essentials designed for everyday routines. Our
              focus is simple: quality products, natural care, and confidence in
              every purchase.
            </p>
            <ButtonLink href="/about" variant="secondary" className="mt-7">
              Our Story
            </ButtonLink>
          </div>
          <div className="scroll-reveal grid gap-5">
            <div className="relative min-h-[280px] overflow-hidden rounded-[2rem] shadow-[0_24px_70px_rgba(47,74,61,0.16)]">
              <Image
                src={publicAsset("/lifestyle/hemp-cream-model.jpg")}
                alt="THE ISMA body care product in a natural skincare routine"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2F4A3D]/72 via-[#2F4A3D]/12 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-semibold uppercase text-[#F8F4EC]/80">
                  Natural care in use
                </p>
                <p className="mt-2 max-w-md font-serif text-3xl leading-tight">
                  Picture-led routines for skin, hair, body, and personal care
                </p>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {["Skincare", "Haircare", "Body Care", "Personal Care"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`/shop?category=${encodeURIComponent(item)}`}
                    className="rounded-[1.7rem] border border-[#2F4A3D]/10 bg-white p-6 shadow-[0_18px_45px_rgba(47,74,61,0.08)] transition hover:-translate-y-1 hover:border-[#2F4A3D]/25"
                  >
                    <p className="font-serif text-3xl text-[#222222]">{item}</p>
                    <p className="mt-3 text-sm leading-6 text-[#222222]/62">
                      Explore clean essentials built for simple, everyday beauty
                      routines.
                    </p>
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            title="Get 10% Off Your First Order"
            text="Join the ISMA community for skincare tips, product updates, and exclusive offers."
          />
          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}
