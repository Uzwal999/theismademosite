"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { ProductVisual } from "@/components/commerce/ProductVisual";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatCurrency } from "@/lib/utils";

type DeliveryMethod = "standard" | "express";

type OrderConfirmation = {
  id: string;
  email: string;
  deliveryLabel: string;
  total: number;
  itemCount: number;
};

const deliveryMethods = {
  standard: {
    label: "Standard UK delivery",
    description: "2-4 working days",
  },
  express: {
    label: "Express UK delivery",
    description: "1-2 working days",
  },
};

export function CheckoutPageClient() {
  const { clearCart, itemCount, items, subtotal } = useCart();
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("standard");
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null,
  );

  const delivery = useMemo(() => {
    if (deliveryMethod === "express") {
      return 5.95;
    }

    return subtotal >= 35 || subtotal === 0 ? 0 : 3.95;
  }, [deliveryMethod, subtotal]);

  const total = subtotal + delivery;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const orderId = `ISMA-${Date.now().toString().slice(-6)}`;

    setConfirmation({
      id: orderId,
      email,
      deliveryLabel: deliveryMethods[deliveryMethod].label,
      total,
      itemCount,
    });
    clearCart();
  };

  if (confirmation) {
    return (
      <div className="bg-[#F8F4EC] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#2F4A3D] text-white">
            <CheckCircle2 size={30} />
          </div>
          <p className="mt-6 text-sm font-semibold uppercase text-[#A46F4D]">
            Order request received
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-[#222222] md:text-6xl">
            Thank you for shopping with THE ISMA
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#222222]/68">
            Your order reference is{" "}
            <span className="font-semibold text-[#2F4A3D]">
              {confirmation.id}
            </span>
            . A confirmation summary has been prepared for{" "}
            <span className="font-semibold text-[#222222]">
              {confirmation.email}
            </span>
            .
          </p>
          <div className="mx-auto mt-8 grid max-w-xl gap-3 rounded-[1.7rem] border border-[#2F4A3D]/10 bg-white p-5 text-left shadow-[0_18px_45px_rgba(47,74,61,0.08)] sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase text-[#222222]/50">Items</p>
              <p className="mt-1 font-serif text-2xl text-[#222222]">
                {confirmation.itemCount}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-[#222222]/50">Delivery</p>
              <p className="mt-1 text-sm font-semibold text-[#222222]">
                {confirmation.deliveryLabel}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-[#222222]/50">Total</p>
              <p className="mt-1 font-serif text-2xl text-[#2F4A3D]">
                {formatCurrency(confirmation.total)}
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/shop">Continue Shopping</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact Support
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#F8F4EC] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-[#2F4A3D] shadow-sm">
            <PackageCheck size={30} />
          </div>
          <h1 className="mt-6 font-serif text-4xl text-[#222222] md:text-6xl">
            Your cart is empty
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-[#222222]/68">
            Add skincare, haircare, body care, or personal care essentials
            before starting checkout.
          </p>
          <ButtonLink href="/shop" className="mt-8">
            Shop Products
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F4EC] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Checkout"
          title="Review your order"
          text="Confirm your details, choose delivery, and submit your THE ISMA order request."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px]">
          <form
            className="space-y-6 rounded-[2rem] bg-white p-6 shadow-[0_24px_70px_rgba(47,74,61,0.12)] md:p-8"
            onSubmit={handleSubmit}
          >
            <section>
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F8F4EC] text-[#2F4A3D]">
                  <LockKeyhole size={18} />
                </span>
                <h2 className="font-serif text-3xl text-[#222222]">
                  Contact details
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="First name" name="firstName" autoComplete="given-name" />
                <Field label="Last name" name="lastName" autoComplete="family-name" />
                <Field
                  label="Email address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="sm:col-span-2"
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="sm:col-span-2"
                />
              </div>
            </section>

            <section className="border-t border-[#2F4A3D]/10 pt-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F8F4EC] text-[#2F4A3D]">
                  <Truck size={18} />
                </span>
                <h2 className="font-serif text-3xl text-[#222222]">
                  Delivery address
                </h2>
              </div>
              <div className="grid gap-4">
                <Field
                  label="Address line 1"
                  name="address1"
                  autoComplete="address-line1"
                />
                <Field
                  label="Address line 2"
                  name="address2"
                  autoComplete="address-line2"
                  required={false}
                />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Town or city" name="city" autoComplete="address-level2" />
                  <Field label="Postcode" name="postcode" autoComplete="postal-code" />
                  <Field
                    label="Country"
                    name="country"
                    autoComplete="country-name"
                    defaultValue="United Kingdom"
                  />
                </div>
              </div>
            </section>

            <section className="border-t border-[#2F4A3D]/10 pt-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F8F4EC] text-[#2F4A3D]">
                  <CreditCard size={18} />
                </span>
                <h2 className="font-serif text-3xl text-[#222222]">
                  Delivery method
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {(["standard", "express"] as DeliveryMethod[]).map((method) => {
                  const isSelected = deliveryMethod === method;
                  const methodPrice =
                    method === "express"
                      ? 5.95
                      : subtotal >= 35
                        ? 0
                        : 3.95;

                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setDeliveryMethod(method)}
                      className={`rounded-[1.3rem] border p-4 text-left transition ${
                        isSelected
                          ? "border-[#2F4A3D] bg-[#F8F4EC]"
                          : "border-[#2F4A3D]/12 bg-white hover:border-[#2F4A3D]/35"
                      }`}
                    >
                      <span className="block text-sm font-semibold text-[#222222]">
                        {deliveryMethods[method].label}
                      </span>
                      <span className="mt-1 block text-sm text-[#222222]/60">
                        {deliveryMethods[method].description}
                      </span>
                      <span className="mt-3 block font-serif text-2xl text-[#2F4A3D]">
                        {methodPrice === 0 ? "Free" : formatCurrency(methodPrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <p className="flex gap-3 rounded-2xl bg-[#F8F4EC] p-4 text-sm leading-6 text-[#222222]/68">
              <ShieldCheck className="shrink-0 text-[#2F4A3D]" size={20} />
              Payment details are handled by the secure payment provider after
              order review.
            </p>

            <Button type="submit" size="lg" className="w-full">
              Submit Order Request
            </Button>
          </form>

          <aside className="h-fit rounded-[2rem] bg-white p-6 shadow-[0_24px_70px_rgba(47,74,61,0.12)]">
            <h2 className="font-serif text-3xl text-[#222222]">Order Summary</h2>
            <div className="mt-5 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="grid grid-cols-[76px_1fr] gap-3 border-b border-[#2F4A3D]/10 pb-4 last:border-b-0"
                >
                  <ProductVisual
                    product={item.product}
                    size="sm"
                    className="h-20 rounded-2xl shadow-none"
                  />
                  <div>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="text-sm font-semibold text-[#222222] hover:text-[#2F4A3D]"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-1 text-sm text-[#222222]/60">
                      Qty {item.quantity}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#2F4A3D]">
                      {formatCurrency(item.product.priceValue * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <SummaryRow label="Subtotal" value={formatCurrency(subtotal)} />
              <SummaryRow
                label="Delivery"
                value={delivery === 0 ? "Free" : formatCurrency(delivery)}
              />
              <div className="flex items-center justify-between border-t border-[#2F4A3D]/10 pt-4">
                <span className="font-semibold text-[#222222]">Total</span>
                <span className="font-serif text-3xl text-[#2F4A3D]">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  className?: string;
  defaultValue?: string;
  required?: boolean;
};

function Field({
  autoComplete,
  className,
  defaultValue,
  label,
  name,
  required = true,
  type = "text",
}: FieldProps) {
  return (
    <label className={className}>
      <span className="text-sm font-medium text-[#222222]">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        className="mt-2 h-12 w-full rounded-2xl border border-[#2F4A3D]/15 bg-[#F8F4EC]/55 px-4 text-sm text-[#222222] outline-none transition focus:border-[#2F4A3D]"
      />
    </label>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[#222222]/68">
      <span>{label}</span>
      <span className="font-medium text-[#222222]">{value}</span>
    </div>
  );
}
