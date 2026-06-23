import type { Metadata } from "next";

import { PolicyPage } from "@/components/ui/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy information for customers shopping with THE ISMA.",
};

const sections = [
  {
    title: "Information We Collect",
    text: "THE ISMA collects the information needed to process orders, respond to enquiries, and provide customer care, such as contact details, delivery details, and order information.",
  },
  {
    title: "How Information Is Used",
    text: "Customer information is used to complete orders, communicate about purchases, improve the shopping experience, and send updates only where permission has been given.",
  },
  {
    title: "Payments",
    text: "Payment information should be processed by a secure payment provider. THE ISMA does not need to store full card details in the storefront.",
  },
  {
    title: "Customer Choices",
    text: "Customers can contact THE ISMA to ask about their information, update contact details, or unsubscribe from marketing emails.",
  },
];

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Privacy and customer data"
      text="A clear overview of how customer information is handled while browsing, contacting, and shopping with THE ISMA."
      sections={sections}
    />
  );
}
