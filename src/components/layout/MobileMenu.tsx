"use client";

import Link from "next/link";
import { X } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { BrandLogo } from "./BrandLogo";

type NavItem = {
  label: string;
  href: string;
};

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
};

export function MobileMenu({ isOpen, navItems, onClose }: MobileMenuProps) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-[#222222]/35 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[86vw] max-w-sm bg-white p-6 shadow-[0_0_70px_rgba(34,34,34,0.2)] transition-transform duration-500 lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between">
          <BrandLogo onClick={onClose} imageClassName="w-20" />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#222222] transition hover:bg-[#F8F4EC]"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="mt-8 grid gap-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="rounded-2xl px-4 py-3 text-base font-medium text-[#222222] transition hover:bg-[#F8F4EC] hover:text-[#2F4A3D]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 rounded-[1.5rem] bg-[#F8F4EC] p-5">
          <p className="font-serif text-2xl text-[#222222]">
            Simple beauty essentials
          </p>
          <p className="mt-2 text-sm leading-6 text-[#222222]/65">
            Discover clean, natural care for skin, hair, body, and everyday
            confidence.
          </p>
          <ButtonLink href="/shop" className="mt-5 w-full" onClick={onClose}>
            Shop now
          </ButtonLink>
        </div>
      </aside>
    </>
  );
}
