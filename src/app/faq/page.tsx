import type { Metadata } from "next";

import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Find answers about THE ISMA orders, delivery, returns, products, ingredients, and account questions.",
};

export default function FAQPage() {
  return (
    <div className="bg-[#F8F4EC] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          text="Quick support for shopping, products, delivery, returns, ingredients, and account questions."
        />

        <div className="mt-12 space-y-10">
          {faqs.map((group) => (
            <section key={group.category} className="scroll-reveal">
              <h2 className="mb-4 font-serif text-3xl text-[#222222]">
                {group.category}
              </h2>
              <FAQAccordion items={group.items} defaultOpen={0} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
