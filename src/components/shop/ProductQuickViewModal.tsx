"use client";

import React, { useState } from "react";
import { X, Sun, Moon, Check, ShoppingBag, Star, Sparkles, Camera, Box } from "lucide-react";
import { Product } from "@/data/petShopData";
import ProductPreview3D from "@/components/three/ProductPreview3D";

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedSize?: string) => void;
}

export default function ProductQuickViewModal({
  product,
  onClose,
  onAddToCart,
}: ProductQuickViewModalProps) {
  const [studioWarm, setStudioWarm] = useState(false);
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");
  const [selectedSize, setSelectedSize] = useState<string>("");

  if (!product) return null;

  const activeSize =
    selectedSize && product.sizes?.includes(selectedSize)
      ? selectedSize
      : product.sizes?.[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`3D view of ${product.name}`}
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-ink/10 bg-cream shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/90 text-ink transition hover:bg-ink hover:text-white"
          aria-label="Close 3D modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Live 3D Studio Viewport / Real Photo */}
        <div
          className={`relative flex flex-col justify-between p-6 transition-colors duration-300 ${
            studioWarm
              ? "bg-gradient-to-br from-[#2B211B] via-[#1C1917] to-[#3A281E] text-cream"
              : "bg-gradient-to-br from-linen via-white to-linen text-ink"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-full border border-ink/10 bg-white/80 p-0.5 text-ink">
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition ${
                  viewMode === "3d" ? "bg-ink text-cream" : "text-ink/70"
                }`}
              >
                <Box className="h-3.5 w-3.5" /> 3D View
              </button>
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition ${
                  viewMode === "photo" ? "bg-coral text-white" : "text-ink/70"
                }`}
              >
                <Camera className="h-3.5 w-3.5" /> Real Photo
              </button>
            </div>

            {viewMode === "3d" && (
              <button
                type="button"
                onClick={() => setStudioWarm((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  studioWarm
                    ? "border-white/20 bg-white/10 text-cream hover:bg-white/20"
                    : "border-ink/12 bg-white text-ink hover:bg-ink hover:text-white"
                }`}
              >
                {studioWarm ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber" /> Warm
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-sage" /> Daylight
                  </>
                )}
              </button>
            )}
          </div>

          {viewMode === "3d" ? (
            <ProductPreview3D
              kind={product.model3D}
              colorHex={product.colorHex}
              accentHex={product.accentHex}
              studioWarm={studioWarm}
              className="my-2 h-72 w-full sm:h-80"
            />
          ) : (
            <div className="my-3 overflow-hidden rounded-2xl border border-ink/10 shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover sm:h-80"
              />
            </div>
          )}

          <p
            className={`text-center text-xs ${
              studioWarm ? "text-cream/65" : "text-ink/55"
            }`}
          >
            {viewMode === "3d"
              ? "Drag anywhere on the 3D model to inspect proportions & craft finish"
              : "Real studio photograph from Pawcraft Atelier"}
          </p>
        </div>

        {/* Right: Product Craft Details */}
        <div className="flex flex-col justify-between p-7 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sage uppercase">
              <span>{product.category}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-amber">
                <Star className="h-3.5 w-3.5 fill-current" />
                {product.rating.toFixed(1)} ({product.reviewsCount} reviews)
              </span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-ink/70">{product.subtitle}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-ink">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-ink/45 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              {product.description}
            </p>

            <ul className="mt-4 space-y-2">
              {product.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-2 text-xs font-medium text-ink/80"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage/15 text-sage">
                    <Check className="h-3 w-3" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-5">
                <div className="text-xs font-semibold tracking-wide text-ink/60 uppercase">
                  Select Edition / Size
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((sz) => {
                    const selected = activeSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                          selected
                            ? "border-ink bg-ink text-cream"
                            : "border-ink/15 bg-white text-ink hover:border-coral"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product, activeSize);
              onClose();
            }}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-coral px-6 py-4 text-sm font-bold text-white shadow-lg shadow-coral/25 transition hover:-translate-y-0.5 hover:bg-coral-dark"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Bag — ${product.price}
          </button>
        </div>
      </div>
    </div>
  );
}
