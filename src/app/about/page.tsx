import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Leaf, ShieldCheck, Sparkles } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publicAsset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about THE ISMA, a UK-based beauty brand focused on simple, natural beauty essentials for everyday routines.",
};

const values = [
  {
    title: "Simple Routines",
    text: "Products are positioned for everyday use, with clear copy and easy product discovery.",
    icon: Sparkles,
  },
  {
    title: "Natural Care",
    text: "Ingredient stories focus on oils, clays, and familiar beauty essentials.",
    icon: Leaf,
  },
  {
    title: "Customer Trust",
    text: "The experience is built around clear information, accessible support, and confident shopping.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F8F4EC]">
      <section className="relative overflow-hidden bg-[#2F4A3D] py-24 text-white">
        <Image
          src={publicAsset("/lifestyle/hemp-cream-model.jpg")}
          alt="THE ISMA natural skincare routine"
          fill
          sizes="100vw"
          fetchPriority="high"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[#2F4A3D]/82" />
        <div className="absolute inset-0 texture-bg opacity-20" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-semibold uppercase text-[#D9C4A3]">
            UK-Based Beauty Brand
          </p>
          <h1 className="font-serif text-5xl leading-tight md:text-7xl">
            A calmer way to shop everyday beauty
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-white/75">
            THE ISMA is a UK-based beauty brand focused on simple, natural
            beauty essentials for everyday routines. The brand is designed to
            feel family-owned, trustworthy, and customer-focused.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Mission"
              title="Quality products, natural care, confidence in every purchase"
              text="THE ISMA keeps beauty shopping clear and grounded, with products that support simple routines across skincare, haircare, body care, and personal care."
              className="mx-0"
            />
            <ButtonLink href="/shop" className="mt-8">
              Shop THE ISMA
              <ArrowRight size={18} />
            </ButtonLink>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(47,74,61,0.12)]">
            <div className="relative h-72">
              <Image
                src={publicAsset("/lifestyle/hemp-cream-banner.jpg")}
                alt="THE ISMA hemp cream product on a natural beauty background"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-4 p-6 md:p-8">
              {[
                "Clean, modern ecommerce experience",
                "Natural ingredient storytelling",
                "Clear beauty guidance without unrealistic promises",
                "Mobile-first shopping and clear customer support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#2F4A3D]" size={22} />
                  <p className="text-sm font-medium text-[#222222]/75">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Values"
            title="Soft, practical beauty values"
            text="A premium but approachable beauty experience that feels natural, clear, and trustworthy."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-[1.7rem] border border-[#2F4A3D]/10 bg-[#F8F4EC] p-6 transition hover:-translate-y-1"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#2F4A3D] text-white">
                    <Icon size={21} />
                  </span>
                  <h2 className="mt-6 font-serif text-3xl text-[#222222]">
                    {value.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#222222]/65">
                    {value.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-[0_24px_70px_rgba(47,74,61,0.1)]">
              <p className="text-sm font-semibold uppercase text-[#A46F4D]">
                Ingredient Philosophy
              </p>
              <h2 className="mt-4 font-serif text-4xl text-[#222222]">
                Familiar beauty ingredients, explained clearly
              </h2>
              <p className="mt-5 text-base leading-8 text-[#222222]/68">
                Each product page explains how an essential can fit into a
                daily routine, using grounded beauty language around appearance,
                softness, nourishment, and comfort.
              </p>
            </div>
            <div className="rounded-[2rem] bg-[#D9C4A3] p-8 text-[#222222] shadow-[0_24px_70px_rgba(164,111,77,0.12)]">
              <p className="text-sm font-semibold uppercase text-[#2F4A3D]">
                Trust
              </p>
              <h2 className="mt-4 font-serif text-4xl">
                Built for confident UK shoppers
              </h2>
              <p className="mt-5 text-base leading-8 text-[#222222]/70">
                Clear navigation, contact routes, FAQ support, delivery
                messaging, and product education help shoppers make confident
                choices without clutter.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeading
            title="Find your everyday essential"
            text="Explore skincare, haircare, body care, and personal care products made for simple beauty routines."
          />
          <ButtonLink href="/shop" className="mt-8">
            Shop All Products
            <ArrowRight size={18} />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
