import type { Metadata } from "next";

import { ShopPageClient } from "./ShopPageClient";

export const metadata: Metadata = {
  title: "Shop Beauty Essentials",
  description:
    "Explore skincare, haircare, body care, and personal care products from THE ISMA.",
};

type ShopPageProps = {
  searchParams: Promise<{
    category?: string;
    concern?: string;
    filter?: string;
  }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;

  return (
    <ShopPageClient
      initialCategory={params.category}
      initialConcern={params.concern}
      initialFilter={params.filter}
    />
  );
}
