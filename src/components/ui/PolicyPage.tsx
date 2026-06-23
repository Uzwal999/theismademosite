import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

type PolicySection = {
  title: string;
  text: string;
};

type PolicyPageProps = {
  eyebrow: string;
  title: string;
  text: string;
  sections: PolicySection[];
};

export function PolicyPage({ eyebrow, sections, text, title }: PolicyPageProps) {
  return (
    <div className="bg-[#F8F4EC] py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} text={text} />
        <div className="mt-12 grid gap-4">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-[1.5rem] border border-[#2F4A3D]/10 bg-white p-6 shadow-[0_18px_45px_rgba(47,74,61,0.08)]"
            >
              <h2 className="font-serif text-3xl text-[#222222]">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#222222]/68">
                {section.text}
              </p>
            </section>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/shop">
            Shop Products
            <ArrowRight size={17} />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact Customer Care
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
