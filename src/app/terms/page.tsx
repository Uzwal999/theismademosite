import type { Metadata } from "next";

import { PolicyPage } from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms and customer guidance for using THE ISMA storefront.",
};

const sections = [
  {
    title: "Using the Storefront",
    text: "Customers should use THE ISMA product information, ingredient guidance, and checkout details carefully before submitting an order request.",
  },
  {
    title: "Product Information",
    text: "Beauty product information is provided for general shopping guidance. Always check packaging for the full current ingredient list and usage directions.",
  },
  {
    title: "Orders",
    text: "Orders are subject to stock availability, delivery eligibility, payment confirmation, and customer care checks where required.",
  },
  {
    title: "Support",
    text: "For order questions, delivery support, product guidance, or returns help, customers can contact THE ISMA customer care from the contact page.",
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Terms"
      title="Storefront terms and guidance"
      text="Understand how to use THE ISMA product pages, checkout flow, customer support, and product guidance."
      sections={sections}
    />
  );
}
