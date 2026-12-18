"use client";

import React, { useState } from "react";
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles, CheckCircle2 } from "lucide-react";
import { Product } from "@/data/petShopData";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string | undefined, delta: number) => void;
  onRemove: (productId: string, size: string | undefined) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = promoApplied ? Math.round(subtotal * 0.15 * 100) / 100 : 0;
  const total = Math.max(0, subtotal - discount);
  const freeShippingThreshold = 90;
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === "PAWCRAFT7") {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
    }, 350);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col justify-between bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-ink/10 px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-5 w-5 text-coral" />
              <h2 className="font-display text-xl font-bold text-ink">
                Your Studio Bag
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink hover:bg-ink hover:text-white"
              aria-label="Close bag"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="mt-4 rounded-2xl bg-linen/80 p-3">
            <div className="flex items-center justify-between text-xs font-medium text-ink/75">
              <span>
                {subtotal >= freeShippingThreshold
                  ? "Complimentary Cold-Pack Express Shipping unlocked!"
                  : `Add $${Math.max(0, freeShippingThreshold - subtotal)} more for free express shipping`}
              </span>
              <span className="font-bold text-sage">{Math.round(progress)}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-coral to-sage transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage/15 text-sage">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                Order Reserved!
              </h3>
              <p className="mt-2 max-w-xs text-sm text-ink/70">
                Thank you for celebrating 7 years with Pawcraft Atelier. Your
                hand-packed studio box is queued for same-day preparation.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="mt-6 rounded-full bg-ink px-6 py-2.5 text-xs font-bold text-cream"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-linen text-coral">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                Your bag is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-ink/60">
                Explore our 3D-inspected collars, organic nutrition elixirs, and
                orthopedic beds.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize ?? "default"}`}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-ink/8 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-14 w-14 shrink-0 rounded-xl border border-ink/10 object-cover"
                    />
                    <div>
                      <div className="font-semibold text-sm text-ink">
                        {item.product.name}
                      </div>
                      {item.selectedSize && (
                        <div className="mt-0.5 text-xs text-ink/55">
                          {item.selectedSize}
                        </div>
                      )}
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedSize, -1)
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/15 text-ink hover:bg-linen"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.selectedSize, 1)
                          }
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/15 text-ink hover:bg-linen"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className="font-display text-base font-bold text-ink">
                      ${item.product.price * item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onRemove(item.product.id, item.selectedSize)
                      }
                      className="text-ink/40 transition hover:text-coral"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="border-t border-ink/10 bg-white px-6 py-5">
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Try PAWCRAFT7 for 15% off"
                className="flex-1 rounded-xl border border-ink/15 bg-cream px-3 py-2 text-xs font-medium text-ink outline-none focus:border-coral"
              />
              <button
                type="submit"
                className="rounded-xl bg-ink px-4 py-2 text-xs font-bold text-cream hover:bg-ink/85"
              >
                {promoApplied ? "Applied!" : "Apply"}
              </button>
            </form>

            {promoApplied && (
              <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-sage">
                <Sparkles className="h-3.5 w-3.5" />
                7-Year Anniversary 15% discount (-${discount.toFixed(2)})
              </div>
            )}

            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="font-medium text-ink/70">Estimated Total</span>
              <span className="font-display text-2xl font-bold text-ink">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full rounded-2xl bg-coral py-3.5 text-sm font-bold text-white shadow-lg shadow-coral/25 transition hover:bg-coral-dark"
            >
              Complete Studio Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
