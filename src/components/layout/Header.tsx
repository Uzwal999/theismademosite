"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag, UserRound } from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";
import { MobileMenu } from "./MobileMenu";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Skincare", href: "/shop?category=Skincare" },
  { label: "Haircare", href: "/shop?category=Haircare" },
  { label: "Body Care", href: "/shop?category=Body%20Care" },
  { label: "Best Sellers", href: "/shop?filter=Best%20Sellers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-30 border-b transition-all duration-300",
          hasScrolled
            ? "border-[#2F4A3D]/10 bg-white/86 shadow-[0_10px_35px_rgba(47,74,61,0.08)] backdrop-blur-xl"
            : "border-transparent bg-[#F8F4EC]/92 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="rounded-full p-2 text-[#222222] transition hover:bg-white lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <BrandLogo imageClassName="w-20 sm:w-24" />

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.slice(0, 6).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#222222]/76 transition hover:text-[#2F4A3D]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/shop"
              className="rounded-full p-2 text-[#222222] transition hover:bg-white hover:text-[#2F4A3D]"
              aria-label="Search products"
            >
              <Search size={20} />
            </Link>
            <Link
              href="/contact"
              className="hidden rounded-full p-2 text-[#222222] transition hover:bg-white hover:text-[#2F4A3D] sm:inline-flex"
              aria-label="Customer care"
            >
              <UserRound size={20} />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative rounded-full p-2 text-[#222222] transition hover:bg-white hover:text-[#2F4A3D]"
              aria-label="Open cart"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 ? (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#A46F4D] px-1 text-[11px] font-semibold text-white">
                  {itemCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        isOpen={isMenuOpen}
        navItems={navItems}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}
