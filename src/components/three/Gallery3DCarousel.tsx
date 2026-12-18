"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Camera, Play, Pause } from "lucide-react";

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  tag: string;
}

interface Gallery3DCarouselProps {
  photos: GalleryPhoto[];
}

export default function Gallery3DCarousel({ photos }: Gallery3DCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [spreadPx, setSpreadPx] = useState(230);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 480) setSpreadPx(105);
      else if (w < 768) setSpreadPx(155);
      else setSpreadPx(235);
    };
    updateSpread();
    window.addEventListener("resize", updateSpread);
    return () => window.removeEventListener("resize", updateSpread);
  }, []);

  useEffect(() => {
    if (!autoRotate || photos.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoRotate, photos.length]);

  const goPrev = () => {
    setAutoRotate(false);
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    setAutoRotate(false);
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const getRelativeOffset = (index: number) => {
    const total = photos.length;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-b from-linen/90 via-cream to-linen/70 py-8 shadow-xl sm:rounded-[2.25rem] sm:py-10">
      {/* Header */}
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 sm:px-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/12 px-3 py-1 text-xs font-bold text-coral-dark">
            <Camera className="h-3.5 w-3.5" />
            Real Studio Moments • 3D Coverflow
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            Life Inside Pawcraft Atelier
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-xs font-bold text-ink transition hover:border-coral hover:text-coral"
          >
            {autoRotate ? (
              <>
                <Pause className="h-3.5 w-3.5 text-coral" /> Pause Orbit
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-sage" /> Auto Orbit
              </>
            )}
          </button>
          <button
            type="button"
            onClick={goPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition hover:bg-ink hover:text-white"
            aria-label="Previous 3D photo"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition hover:bg-ink hover:text-white"
            aria-label="Next 3D photo"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 3D Perspective Coverflow Stage with Mobile Swipe */}
      <div
        className="relative mx-auto mt-7 h-[335px] w-full max-w-5xl touch-pan-y sm:mt-8 sm:h-[395px]"
        style={{ perspective: "1300px" }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 36) {
            if (dx > 0) goPrev();
            else goNext();
          }
          touchStartX.current = null;
        }}
      >
        <div className="relative flex h-full w-full items-center justify-center preserve-3d">
          {photos.map((photo, idx) => {
            const offset = getRelativeOffset(idx);
            const abs = Math.abs(offset);
            const isVisible = abs <= 2;
            const translateX = offset * spreadPx;
            const translateZ = -abs * 145 + (offset === 0 ? 50 : 0);
            const rotateY = offset * -24;
            const scale = offset === 0 ? 1 : Math.max(0.7, 1 - abs * 0.15);
            const opacity = isVisible ? Math.max(0.3, 1 - abs * 0.3) : 0;

            return (
              <div
                key={photo.id}
                onClick={() => {
                  setAutoRotate(false);
                  setActiveIndex(idx);
                }}
                style={{
                  transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 20 - abs,
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className="group absolute w-[225px] cursor-pointer overflow-hidden rounded-[1.6rem] border border-white/80 bg-white shadow-[0_28px_60px_-18px_rgba(28,25,23,0.35)] transition-all duration-500 ease-out sm:w-[310px] sm:rounded-[1.8rem]"
              >
                <div className="relative h-52 w-full overflow-hidden bg-linen sm:h-64">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold text-cream backdrop-blur-sm">
                    <Sparkles className="h-2.5 w-2.5 text-amber" />
                    {photo.tag}
                  </span>
                </div>
                <div className="p-3.5 sm:p-4">
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {photo.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] text-ink/65 sm:text-xs">
                    {photo.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="mt-3 flex justify-center gap-2">
        {photos.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setAutoRotate(false);
              setActiveIndex(idx);
            }}
            aria-label={`View ${p.title}`}
            className={`h-2 rounded-full transition-all ${
              idx === activeIndex
                ? "w-7 bg-coral"
                : "w-2 bg-ink/20 hover:bg-ink/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
