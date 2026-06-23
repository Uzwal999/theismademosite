import type { Metadata } from "next";

import { CheckoutPageClient } from "./CheckoutPageClient";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Review your THE ISMA cart, choose delivery, and complete your order request.",
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
