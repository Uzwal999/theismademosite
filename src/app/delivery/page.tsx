import type { Metadata } from "next";

import { PolicyPage } from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Delivery",
  description:
    "Delivery information for THE ISMA UK beauty essentials orders.",
};

const sections = [
  {
    title: "UK Standard Delivery",
    text: "Standard UK delivery usually arrives within 2-4 working days after dispatch. Free standard delivery is available on orders over £35.",
  },
  {
    title: "Express Delivery",
    text: "Express UK delivery is available at checkout for customers who need their order sooner. Estimated timing is shown before you submit your order request.",
  },
  {
    title: "Order Tracking",
    text: "Once an order is dispatched, tracking details are sent to the email address used at checkout where tracking is available.",
  },
  {
    title: "Delivery Support",
    text: "If a parcel is delayed, damaged, or missing, contact customer care with your order reference so the team can help investigate.",
  },
];

export default function DeliveryPage() {
  return (
    <PolicyPage
      eyebrow="Delivery"
      title="Clear UK delivery for everyday beauty orders"
      text="Review delivery options, estimated timing, and support guidance before placing an order with THE ISMA."
      sections={sections}
    />
  );
}
