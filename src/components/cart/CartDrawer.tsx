"use client";

import { Minus, Plus, ShoppingBag, X } from "lucide-react";

import { ProductVisual } from "@/components/commerce/ProductVisual";
import { Button, ButtonLink } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const {
    closeCart,
    isOpen,
    items,
    removeItem,
    subtotal,
    updateQuantity,
  } = useCart();
  const delivery = subtotal >= 35 || subtotal === 0 ? 0 : 3.95;
  const estimatedTotal = subtotal + delivery;

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-[#222222]/35 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`fixed right-0 top-0 z-[60] flex h-full w-full max-w-md flex-col bg-white shadow-[0_0_70px_rgba(34,34,34,0.18)] transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-[#2F4A3D]/10 px-5 py-4">
          <div>
            <p className="text-sm uppercase text-[#A46F4D]">Your bag</p>
            <h2 className="font-serif text-2xl text-[#222222]">Shopping Cart</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-2 text-[#222222] transition hover:bg-[#F8F4EC]"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="mb-5 rounded-full bg-[#F8F4EC] p-5 text-[#2F4A3D]">
              <ShoppingBag size={34} />
            </div>
            <h3 className="font-serif text-3xl text-[#222222]">
              Your cart is empty
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-[#222222]/65">
              Explore skincare, haircare, body care, and beauty essentials for
              your everyday routine.
            </p>
            <ButtonLink href="/shop" className="mt-7" onClick={closeCart}>
              Continue shopping
            </ButtonLink>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="grid grid-cols-[88px_1fr] gap-4 rounded-3xl border border-[#2F4A3D]/10 bg-[#F8F4EC]/45 p-3"
                  >
                    <ProductVisual
                      product={item.product}
                      size="sm"
                      className="h-24 rounded-2xl shadow-none"
                    />
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-[#222222]">
                            {item.product.name}
                          </p>
                          <p className="text-sm text-[#222222]/60">
                            {item.product.price}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          className="text-xs text-[#A46F4D] underline-offset-4 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="mt-4 inline-flex items-center rounded-full border border-[#2F4A3D]/15 bg-white">
                        <button
                          type="button"
                          className="p-2 text-[#2F4A3D]"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label={`Decrease ${item.product.name} quantity`}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold text-[#222222]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="p-2 text-[#2F4A3D]"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label={`Increase ${item.product.name} quantity`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-[#2F4A3D]/10 p-5">
              <div className="mb-4 space-y-2 text-[#222222]">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Subtotal</span>
                  <span className="font-serif text-2xl">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#222222]/62">
                  <span>Delivery</span>
                  <span>{delivery === 0 ? "Free" : formatCurrency(delivery)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#2F4A3D]/10 pt-3">
                  <span className="text-sm font-semibold">Estimated total</span>
                  <span className="font-serif text-2xl text-[#2F4A3D]">
                    {formatCurrency(estimatedTotal)}
                  </span>
                </div>
              </div>
              <ButtonLink href="/checkout" className="w-full" onClick={closeCart}>
                Checkout
              </ButtonLink>
              <Button
                type="button"
                variant="ghost"
                className="mt-3 w-full"
                onClick={closeCart}
              >
                Continue shopping
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
