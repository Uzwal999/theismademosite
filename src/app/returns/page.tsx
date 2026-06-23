import type { Metadata } from "next";

import { PolicyPage } from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Returns",
  description:
    "Returns and refunds information for THE ISMA beauty essentials orders.",
};

const sections = [
  {
    title: "Return Window",
    text: "Unopened and unused products can be returned within 14 days of delivery. Beauty products must meet hygiene requirements to be eligible.",
  },
  {
    title: "How to Start a Return",
    text: "Contact customer care with your order reference, the item you want to return, and the reason for return before sending products back.",
  },
  {
    title: "Refund Timing",
    text: "Approved refunds are returned to the original payment method and usually appear within 5-10 working days, depending on the payment provider.",
  },
  {
    title: "Damaged or Incorrect Items",
    text: "If an item arrives damaged or incorrect, contact customer care as soon as possible with photos and your order reference.",
  },
];

export default function ReturnsPage() {
  return (
    <PolicyPage
      eyebrow="Returns"
      title="Simple returns guidance"
      text="Review return eligibility, refund timing, and the best way to contact THE ISMA customer care."
      sections={sections}
    />
  );
}
