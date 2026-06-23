import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MessageCircle, ShieldCheck } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact THE ISMA for skincare, haircare, body care, delivery, returns, and customer support questions.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F8F4EC] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="How can we help?"
          text="Reach THE ISMA for product questions, order support, delivery details, and beauty routine guidance."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {[
              {
                icon: Mail,
                title: "Email",
                text: "hello@theisma.co.uk",
              },
              {
                icon: Clock,
                title: "Support Hours",
                text: "Monday to Friday, 9:00-17:00 UK time",
              },
              {
                icon: MessageCircle,
                title: "FAQ",
                text: "Find quick answers about orders, delivery, returns, and products.",
                href: "/faq",
              },
              {
                icon: MessageCircle,
                title: "Social",
                text: "Follow THE ISMA for product updates and everyday beauty inspiration.",
              },
            ].map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex gap-4 rounded-[1.5rem] border border-[#2F4A3D]/10 bg-white p-5 shadow-[0_18px_45px_rgba(47,74,61,0.08)]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F8F4EC] text-[#2F4A3D]">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h2 className="font-serif text-2xl text-[#222222]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-[#222222]/64">
                      {item.text}
                    </p>
                  </div>
                </div>
              );

              return item.href ? (
                <Link key={item.title} href={item.href} className="block">
                  {content}
                </Link>
              ) : (
                <div key={item.title}>{content}</div>
              );
            })}

            <div className="flex gap-3 rounded-[1.5rem] bg-[#2F4A3D] p-5 text-white">
              <ShieldCheck className="shrink-0 text-[#D9C4A3]" size={22} />
              <p className="text-sm leading-6 text-white/75">
                For product safety, patch test new skincare, haircare, and body
                care products before first use.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  );
}
