"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  PawPrint,
  ShoppingBag,
  Sparkles,
  Calendar,
  Star,
  Box,
  Search,
  Award,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  Check,
  Copy,
  Camera,
} from "lucide-react";
import {
  PRODUCTS,
  COMPANIONS,
  CARE_PILLARS,
  REVIEWS,
  HERITAGE_MILESTONES,
  GALLERY_PHOTOS,
  PetCategory,
  Product,
} from "@/data/petShopData";
import PetHero3D, { PetPreset } from "@/components/three/PetHero3D";
import CareStudio3D from "@/components/three/CareStudio3D";
import FloatingBackdrop3D from "@/components/three/FloatingBackdrop3D";
import Gallery3DCarousel from "@/components/three/Gallery3DCarousel";
import TiltCard3D from "@/components/ui/TiltCard3D";
import ProductQuickViewModal from "@/components/shop/ProductQuickViewModal";
import CartDrawer, { CartItem } from "@/components/shop/CartDrawer";
import BookingModal from "@/components/shop/BookingModal";

const CATEGORIES: PetCategory[] = [
  "All",
  "Dogs",
  "Cats",
  "Small Pets",
  "Nutrition",
  "Spa & Care",
];

function ProductPhoto3DFrame({
  product,
  onInspect3D,
}: {
  product: Product;
  onInspect3D: () => void;
}) {
  return (
    <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-linen preserve-3d">
      {/* Real Photo with 3D zoom & parallax */}
      <img
        src={product.image}
        alt={product.name}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />

      {/* Floating 3D Color Swatch & Interactive 360° Trigger */}
      <button
        type="button"
        onClick={onInspect3D}
        style={{ transform: "translateZ(36px)" }}
        className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-ink/85 px-3 py-1.5 text-[11px] font-bold text-cream shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-coral"
      >
        <Box className="h-3.5 w-3.5 text-amber" />
        360° 3D View
      </button>

      <div
        style={{ transform: "translateZ(28px)" }}
        className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink shadow-sm backdrop-blur-sm"
      >
        <Camera className="h-3 w-3 text-sage" />
        Real Photo
      </div>
    </div>
  );
}

export default function PetShopExperience() {
  const [heroPreset, setHeroPreset] = useState<PetPreset>("dog");
  const [selectedCategory, setSelectedCategory] = useState<PetCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePillar, setActivePillar] = useState<string>(CARE_PILLARS[0].id);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSubject, setBookingSubject] = useState<string | undefined>(
    undefined
  );
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: PRODUCTS[0],
      quantity: 1,
      selectedSize: PRODUCTS[0].sizes?.[1],
    },
  ]);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const addToCart = (product: Product, selectedSize?: string) => {
    const size = selectedSize ?? product.sizes?.[0];
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id && item.selectedSize === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedSize: size }];
    });
    showToast(`Added ${product.name} to your studio bag`);
  };

  const updateCartQty = (
    productId: string,
    size: string | undefined,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.selectedSize === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: string | undefined) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.selectedSize === size)
      )
    );
  };

  const totalBagCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const currentPillar =
    CARE_PILLARS.find((p) => p.id === activePillar) ?? CARE_PILLARS[0];

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText("PAWCRAFT7").catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-cream text-ink">
      {/* Ambient Floating 3D WebGL Background */}
      <FloatingBackdrop3D />

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-ink/10 bg-ink px-5 py-2.5 text-xs font-semibold text-cream shadow-xl">
          <span className="inline-flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-coral" />
            {toast}
          </span>
        </div>
      )}

      {/* Floating Glass Header */}
      <header className="sticky top-0 z-40 border-b border-ink/8 bg-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-coral text-white shadow-md shadow-coral/25">
              <PawPrint className="h-5 w-5" />
            </span>
            <div>
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                PAWCRAFT
              </span>
              <span className="block text-[10px] font-semibold tracking-widest text-sage uppercase">
                Atelier • Est. 2019
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-ink/75 md:flex">
            <a href="#shop" className="transition hover:text-coral">
              3D Boutique
            </a>
            <a href="#gallery" className="transition hover:text-coral">
              Photo Gallery
            </a>
            <a href="#studio" className="transition hover:text-coral">
              7-Year Care Lab
            </a>
            <a href="#companions" className="transition hover:text-coral">
              Companions
            </a>
            <a href="#reviews" className="transition hover:text-coral">
              Stories
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setBookingSubject("Hydro-Microbubble Full Spa");
                setBookingOpen(true);
              }}
              className="hidden items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-bold text-ink transition hover:border-coral hover:text-coral sm:inline-flex"
            >
              <Calendar className="h-3.5 w-3.5 text-coral" />
              Book Spa
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-bold text-cream shadow-md transition hover:bg-coral"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Bag</span>
              <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-coral px-1.5 text-[11px] font-extrabold text-white">
                {totalBagCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-14 lg:pb-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 1, y: 0, rotateX: 0 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{ transformPerspective: 1000 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-coral/25 bg-white/85 px-3.5 py-1.5 text-xs font-bold text-ink shadow-sm backdrop-blur-sm">
                <Award className="h-4 w-4 text-coral" />
                <span>7+ Years of Holistic Pet Craft &amp; 3D Care Studio</span>
              </div>

              <h1 className="mt-5 font-display text-4xl leading-[1.06] font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Thoughtful Goods &amp;{" "}
                <span className="relative inline-block text-coral">
                  3D Care
                  <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-amber/35" />
                </span>{" "}
                for Every Tail &amp; Whisker.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
                Since 2019, Pawcraft Atelier has paired veterinary nutrition,
                fear-free hydro-spa rituals, and bespoke hardware. Wave paws
                with our 3D companions, browse real studio photography, and
                inspect every craft item in 360°.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-coral/30 transition hover:-translate-y-0.5 hover:bg-coral-dark"
                >
                  Explore 3D Boutique
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setBookingSubject("Hydro-Microbubble Full Spa");
                    setBookingOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/90 px-6 py-3.5 text-sm font-bold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-sage hover:text-sage"
                >
                  <Calendar className="h-4 w-4 text-sage" />
                  Reserve Hydro-Spa
                </button>
              </div>

              {/* 7-Year Proven Stats */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/10 pt-6">
                <div>
                  <div className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    7+ Yrs
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-ink/60">
                    Artisanal Pet Studio
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    18.4k
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-ink/60">
                    Happy Companions
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    4.9 ★
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-ink/60">
                    2,400+ Vet Reviews
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive 3D Hero Companion Stage */}
            <motion.div
              initial={{ opacity: 1, scale: 1, rotateY: 0 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              style={{ transformPerspective: 1200 }}
              className="lg:col-span-6"
            >
              <PetHero3D preset={heroPreset} onPresetChange={setHeroPreset} />
            </motion.div>
          </div>
        </section>

        {/* ANNIVERSARY TRUST BAR */}
        <section className="border-y border-ink/10 bg-linen/75 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-ink/75">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sage" />
                365-Day Craft &amp; Health Guarantee
              </span>
              <span className="inline-flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-coral" />
                Fear-Free Certified Handlers
              </span>
              <span className="inline-flex items-center gap-2">
                <Box className="h-4 w-4 text-amber" />
                Live 360° WebGL Inspection
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyPromo}
              className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition hover:border-coral"
            >
              <span className="text-coral">7-Year Gift:</span>
              <code className="font-mono text-ink">PAWCRAFT7</code>
              <span className="text-ink/55">(15% off)</span>
              {copiedCode ? (
                <Check className="h-3.5 w-3.5 text-sage" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-ink/50" />
              )}
            </button>
          </div>
        </section>

        {/* 3D BOUTIQUE SHOP WITH REAL PHOTOS */}
        <section
          id="shop"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            style={{ transformPerspective: 1000 }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <span className="text-xs font-bold tracking-widest text-coral uppercase">
                Curated Atelier Collection
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                Real Photos, Magnetic 3D Tilt &amp; 360° Inspection
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink/70">
                Explore real photography across our catalog with magnetic 3D
                perspective depth, or open the interactive 360° WebGL viewer on
                any item.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-ink/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search collars, beds, nutrition..."
                className="w-full rounded-full border border-ink/15 bg-white py-2.5 pr-4 pl-10 text-sm text-ink shadow-sm outline-none focus:border-coral"
              />
            </div>
          </motion.div>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-ink text-cream shadow-md"
                      : "border border-ink/12 bg-white text-ink/75 hover:border-coral hover:text-coral"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Product Grid with 3D Scroll Entrance + Magnetic 3D Tilt */}
          <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 28, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                style={{ transformPerspective: 1000 }}
                className="flex"
              >
                <TiltCard3D className="group flex w-full flex-col justify-between rounded-[1.85rem] border border-ink/10 bg-white/95 p-5 shadow-[0_18px_40px_-18px_rgba(28,25,23,0.14)] backdrop-blur-sm">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-sage uppercase">
                        {product.category}
                      </span>
                      {product.badge && (
                        <span className="rounded-full bg-coral/12 px-2.5 py-0.5 text-[11px] font-bold text-coral-dark">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <ProductPhoto3DFrame
                      product={product}
                      onInspect3D={() => setQuickViewProduct(product)}
                    />

                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {product.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink/65">
                          {product.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-ink/8 pt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-xl font-bold text-ink">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-ink/45 line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink/70">
                        <Star className="h-3.5 w-3.5 fill-amber text-amber" />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-ink/15 bg-cream px-3 py-2.5 text-xs font-bold text-ink transition hover:border-coral hover:text-coral"
                      >
                        <Box className="h-3.5 w-3.5" />
                        Inspect 3D
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink px-3 py-2.5 text-xs font-bold text-cream transition hover:bg-coral"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 3D CURVED COVERFLOW REAL PHOTO GALLERY */}
        <section
          id="gallery"
          className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65 }}
            style={{ transformPerspective: 1200 }}
          >
            <Gallery3DCarousel photos={GALLERY_PHOTOS} />
          </motion.div>
        </section>

        {/* DARK 3D CARE LAB & 7-YEAR STORY SECTION */}
        <section
          id="studio"
          className="relative overflow-hidden bg-[#141210] py-20 text-cream"
        >
          <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-coral/15 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sage/20 blur-3xl" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, x: -24, rotateY: 8 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                style={{ transformPerspective: 1000 }}
                className="lg:col-span-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-bold text-amber">
                  <Sparkles className="h-3.5 w-3.5" />7 Years of Craft &amp;
                  Veterinary Rigor
                </span>

                <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                  Built on Seven Years of Trust, Science &amp; Gentle Hands
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-cream/70">
                  Switch between our three core studio pillars or drag the 3D
                  diorama on the right to inspect each clinical emblem.
                </p>

                <div className="mt-7 space-y-3">
                  {CARE_PILLARS.map((pillar) => {
                    const selected = activePillar === pillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => setActivePillar(pillar.id)}
                        className={`w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
                          selected
                            ? "translate-x-1 border-coral bg-white/10 shadow-lg"
                            : "border-white/10 bg-white/5 hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-lg font-bold text-cream">
                            {pillar.title}
                          </span>
                          <span
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                            style={{ backgroundColor: pillar.accentHex }}
                          >
                            {pillar.yearsBadge}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-cream/65">
                          {pillar.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24, rotateY: -8 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
                style={{ transformPerspective: 1000 }}
                className="lg:col-span-6"
              >
                <div className="rounded-[2rem] border border-white/12 bg-gradient-to-b from-white/8 to-white/[0.02] p-6 backdrop-blur-md">
                  <CareStudio3D activePillarId={activePillar} />

                  <div className="mt-4 border-t border-white/10 pt-5">
                    <p className="text-sm leading-relaxed text-cream/80">
                      {currentPillar.description}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      {currentPillar.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/10 bg-black/25 p-3"
                        >
                          <div className="font-display text-2xl font-bold text-amber">
                            {m.value}
                          </div>
                          <div className="text-xs text-cream/60">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 7-Year Heritage Timeline with 3D Hover Tilt */}
            <div className="mt-16 border-t border-white/10 pt-12">
              <div className="mb-6 text-xs font-bold tracking-widest text-amber uppercase">
                2019 — 2026 Studio Timeline
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {HERITAGE_MILESTONES.map((m, idx) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, y: 20, rotateX: 14 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    whileHover={{ y: -6, rotateY: 6, scale: 1.02 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    style={{ transformPerspective: 900 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-lg hover:border-coral/60"
                  >
                    <div className="font-display text-2xl font-bold text-coral">
                      {m.year}
                    </div>
                    <div className="mt-1 font-semibold text-sm text-cream">
                      {m.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-cream/65">
                      {m.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ETHICAL COMPANION SPOTLIGHT WITH REAL PHOTOS */}
        <section
          id="companions"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-widest text-sage uppercase">
                Ethical Companion Matching
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                Meet This Week&apos;s Studio Companions
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink/70">
                Real studio portraits paired with live 3D companion models.
                Switch any pet onto our hero 3D stage or book a private visit.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {COMPANIONS.map((pet, idx) => (
              <motion.div
                key={pet.id}
                initial={{ opacity: 0, y: 26, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                style={{ transformPerspective: 1000 }}
                className="flex"
              >
                <TiltCard3D className="group flex w-full flex-col justify-between rounded-[1.85rem] border border-ink/10 bg-white p-5 shadow-md">
                  <div>
                    <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-linen preserve-3d">
                      <img
                        src={pet.image}
                        alt={`${pet.name} the ${pet.breed}`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                      <span
                        style={{
                          backgroundColor: pet.accentColor,
                          transform: "translateZ(26px)",
                        }}
                        className="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow-md"
                      >
                        {pet.species} • {pet.age}
                      </span>
                      <span
                        style={{ transform: "translateZ(26px)" }}
                        className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-sage backdrop-blur-sm"
                      >
                        ✓ Vet Cleared
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display text-2xl font-bold text-ink">
                        {pet.name}
                      </h3>
                      <p className="text-xs font-medium text-ink/60">
                        {pet.breed}
                      </p>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-ink/75">
                      {pet.story}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pet.temperament.map((trait) => (
                        <span
                          key={trait}
                          className="rounded-full bg-linen px-2.5 py-1 text-[11px] font-semibold text-ink/75"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2 border-t border-ink/8 pt-4">
                    <a
                      href="#"
                      onClick={() => setHeroPreset(pet.heroPreset)}
                      className="inline-flex items-center justify-center rounded-xl border border-ink/15 bg-cream px-3 py-2.5 text-xs font-bold text-ink transition hover:border-coral hover:text-coral"
                    >
                      View 3D Model
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setBookingSubject("Companion Adoption Meet & Greet");
                        setBookingOpen(true);
                      }}
                      className="inline-flex items-center justify-center rounded-xl bg-sage px-3 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
                    >
                      Meet {pet.name}
                    </button>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PET PARENT REVIEWS */}
        <section
          id="reviews"
          className="border-t border-ink/8 bg-linen/60 py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-bold tracking-widest text-coral uppercase">
                Verified Pet Parents
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
                Loved Across 7 Years of Companionship
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {REVIEWS.map((rev, idx) => (
                <motion.div
                  key={rev.id}
                  initial={{ opacity: 0, y: 24, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  style={{ transformPerspective: 1000 }}
                  className="flex"
                >
                  <TiltCard3D
                    intensity={7}
                    className="flex w-full flex-col justify-between rounded-[1.75rem] border border-ink/10 bg-white p-6 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5 text-amber">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <span className="rounded-full bg-sage/12 px-2.5 py-0.5 text-[11px] font-bold text-sage">
                          {rev.tenure}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-ink/80">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 border-t border-ink/8 pt-4">
                      <div className="text-sm font-bold text-ink">
                        {rev.owner}
                      </div>
                      <div className="text-xs text-ink/60">
                        {rev.petName} • {rev.city}
                      </div>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-ink/10 bg-ink py-12 text-cream">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral text-white">
                <PawPrint className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-bold">
                PAWCRAFT Atelier
              </span>
            </div>
            <p className="mt-2 max-w-sm text-xs text-cream/65">
              Seven years of artisanal pet goods, holistic nutrition, and
              interactive 3D companion care.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-cream/75">
            <a href="#shop" className="hover:text-coral">
              3D Boutique
            </a>
            <a href="#gallery" className="hover:text-coral">
              Photo Gallery
            </a>
            <a href="#studio" className="hover:text-coral">
              Care Lab
            </a>
            <a href="#companions" className="hover:text-coral">
              Companions
            </a>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="rounded-full bg-coral px-4 py-2 font-bold text-white hover:bg-coral-dark"
            >
              Book Studio Visit
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
        onClearCart={() => setCart([])}
      />

      <BookingModal
        open={bookingOpen}
        initialSubject={bookingSubject}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
