"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type FilterDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function FilterDrawer({ isOpen, onClose, children }: FilterDrawerProps) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#222222]/35 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[88vw] max-w-sm overflow-y-auto bg-white p-5 shadow-[0_0_70px_rgba(34,34,34,0.2)] transition-transform duration-500 lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Shop filters"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-2xl text-[#222222]">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#222222] transition hover:bg-[#F8F4EC]"
            aria-label="Close filters"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </aside>
    </>
  );
}
