import type { Metadata } from "next";

import { ShopPageClient } from "./ShopPageClient";

export const metadata: Metadata = {
  title: "Shop Beauty Essentials",
  description:
    "Explore skincare, haircare, body care, and personal care products from THE ISMA.",
};

export default function ShopPage() {
  return <ShopPageClient />;
}
