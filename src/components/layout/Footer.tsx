import Link from "next/link";
import { Mail } from "lucide-react";

import { BrandLogo } from "./BrandLogo";
import { NewsletterSignup } from "./NewsletterSignup";

const footerGroups = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Skincare", href: "/shop?category=Skincare" },
      { label: "Haircare", href: "/shop?category=Haircare" },
      { label: "Body Care", href: "/shop?category=Body%20Care" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Delivery", href: "/delivery" },
      { label: "Returns", href: "/returns" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Ingredients", href: "/about" },
      { label: "Best Sellers", href: "/shop?filter=Best%20Sellers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#222222] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.1fr_1.5fr] lg:px-8">
        <div>
          <BrandLogo
            variant="light"
            className="rounded-md bg-white px-3 py-2"
            imageClassName="w-24 brightness-100 invert-0"
          />
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">
            UK-based skincare, haircare, body care, and beauty essentials made
            for simple routines and everyday confidence.
          </p>
          <div className="mt-6">
            <a
              href="mailto:hello@theisma.co.uk"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-[#A46F4D]"
            >
              <Mail size={17} />
              hello@theisma.co.uk
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {["Visa", "Mastercard", "Apple Pay", "PayPal"].map((item) => (
              <span
                key={item}
                className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/75"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-serif text-xl">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/66 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
          <p className="text-sm text-white/55">
            Copyright 2026 THE ISMA. All rights reserved.
          </p>
          <div className="w-full min-w-0 md:w-[360px]">
            <NewsletterSignup compact />
          </div>
        </div>
      </div>
    </footer>
  );
}
