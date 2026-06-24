"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { FilterDrawer } from "@/components/commerce/FilterDrawer";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const categoryFilters = [
  "Skincare",
  "Haircare",
  "Body Care",
  "Personal Care",
  "Best Sellers",
];

const concernFilters = [
  "Dry Skin",
  "Dull Skin",
  "Hair Nourishment",
  "Natural Oils",
  "Acne-Prone Skin",
  "Everyday Glow",
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Name A-Z", value: "name" },
  { label: "Price low to high", value: "price-asc" },
  { label: "Price high to low", value: "price-desc" },
];

type ShopPageClientProps = {
  initialCategory?: string;
  initialConcern?: string;
  initialFilter?: string;
};

export function ShopPageClient({
  initialCategory = "",
  initialConcern = "",
  initialFilter = "",
}: ShopPageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedConcern, setSelectedConcern] = useState(initialConcern);
  const [selectedFilter, setSelectedFilter] = useState(initialFilter);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const loadUrlFilters = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);

      setSelectedCategory(params.get("category") ?? initialCategory);
      setSelectedConcern(params.get("concern") ?? initialConcern);
      setSelectedFilter(params.get("filter") ?? initialFilter);
    }, 0);

    return () => window.clearTimeout(loadUrlFilters);
  }, [initialCategory, initialConcern, initialFilter]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const nextProducts = products.filter((product) => {
      const matchesCategory = selectedCategory
        ? product.category === selectedCategory
        : true;
      const matchesConcern = selectedConcern
        ? product.concerns.includes(selectedConcern)
        : true;
      const matchesBestSeller =
        selectedFilter === "Best Sellers" ? product.badge === "Best Seller" : true;
      const matchesQuery = normalizedQuery
        ? [
            product.name,
            product.category,
            product.shortDescription,
            product.keyBenefit,
            ...product.ingredients,
            ...product.concerns,
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery)
        : true;

      return matchesCategory && matchesConcern && matchesBestSeller && matchesQuery;
    });

    return [...nextProducts].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price-asc") return a.priceValue - b.priceValue;
      if (sortBy === "price-desc") return b.priceValue - a.priceValue;
      return 0;
    });
  }, [query, selectedCategory, selectedConcern, selectedFilter, sortBy]);

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedConcern("");
    setSelectedFilter("");
    setQuery("");
    setSortBy("featured");
  };

  const filterControls = (
    <div className="space-y-7">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-serif text-2xl text-[#222222]">Category</h3>
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-[#A46F4D] underline-offset-4 hover:underline"
          >
            Clear
          </button>
        </div>
        <div className="grid gap-2">
          {categoryFilters.map((filter) => {
            const isBestSeller = filter === "Best Sellers";
            const isActive = isBestSeller
              ? selectedFilter === filter
              : selectedCategory === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  if (isBestSeller) {
                    setSelectedFilter(isActive ? "" : filter);
                    return;
                  }
                  setSelectedCategory(isActive ? "" : filter);
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-left text-sm font-medium transition",
                  isActive
                    ? "border-[#2F4A3D] bg-[#2F4A3D] text-white"
                    : "border-[#2F4A3D]/12 bg-white text-[#222222]/70 hover:border-[#2F4A3D]/40",
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-serif text-2xl text-[#222222]">Concern</h3>
        <div className="grid gap-2">
          {concernFilters.map((filter) => {
            const isActive = selectedConcern === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedConcern(isActive ? "" : filter)}
                className={cn(
                  "rounded-full border px-4 py-2 text-left text-sm font-medium transition",
                  isActive
                    ? "border-[#A46F4D] bg-[#A46F4D] text-white"
                    : "border-[#2F4A3D]/12 bg-white text-[#222222]/70 hover:border-[#A46F4D]/50",
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F8F4EC]">
      <section className="border-b border-[#2F4A3D]/10 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Shop"
            title="Beauty Essentials for Everyday Routines"
            text="Explore skincare, haircare, body care, and personal care products from THE ISMA."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 grid gap-4 lg:grid-cols-[280px_1fr]">
          <aside className="hidden rounded-[1.7rem] border border-[#2F4A3D]/10 bg-white p-5 shadow-[0_18px_45px_rgba(47,74,61,0.08)] lg:block">
            {filterControls}
          </aside>

          <div>
            <div className="mb-5 grid gap-3 rounded-[1.7rem] border border-[#2F4A3D]/10 bg-white p-4 shadow-[0_18px_45px_rgba(47,74,61,0.08)] md:grid-cols-[1fr_auto_auto] md:items-center">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2F4A3D]"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search products, concerns, ingredients"
                  className="h-12 w-full rounded-full border border-[#2F4A3D]/12 bg-[#F8F4EC]/65 pl-11 pr-4 text-sm text-[#222222] outline-none transition focus:border-[#2F4A3D]"
                />
              </div>

              <Button
                type="button"
                variant="outline"
                className="lg:hidden"
                onClick={() => setIsFilterOpen(true)}
              >
                <SlidersHorizontal size={17} />
                Filters
              </Button>

              <label className="sr-only" htmlFor="sort-products">
                Sort products
              </label>
              <select
                id="sort-products"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="h-12 rounded-full border border-[#2F4A3D]/12 bg-white px-4 text-sm font-medium text-[#222222] outline-none transition focus:border-[#2F4A3D]"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#222222]/65">
                Showing{" "}
                <span className="font-semibold text-[#222222]">
                  {filteredProducts.length}
                </span>{" "}
                of {products.length} products
              </p>
              {(selectedCategory || selectedConcern || selectedFilter || query) ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#A46F4D] transition hover:bg-[#F8F4EC]"
                >
                  <X size={15} />
                  Clear filters
                </button>
              ) : null}
            </div>

            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </section>

      <FilterDrawer isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)}>
        {filterControls}
      </FilterDrawer>
    </div>
  );
}
