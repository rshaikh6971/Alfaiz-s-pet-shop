"use client";

import React, { useState } from "react";
import { RotateCw, Check, Calendar, Sparkles } from "lucide-react";

export interface FlipService {
  id: string;
  title: string;
  tag: string;
  duration: string;
  price: string;
  image: string;
  summary: string;
  inclusions: string[];
  accentColor: string;
}

interface FlipServiceCard3DProps {
  service: FlipService;
  onBook: (serviceTitle: string) => void;
}

export default function FlipServiceCard3D({
  service,
  onBook,
}: FlipServiceCard3DProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group relative h-[360px] w-full cursor-pointer perspective-1200"
      onClick={() => setFlipped((f) => !f)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      aria-label={`${service.title} — flip card for details`}
    >
      <div
        className="relative h-full w-full transition-transform duration-700 ease-out preserve-3d"
        style={{
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT FACE */}
        <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.85rem] border border-ink/10 bg-white shadow-[0_20px_45px_-18px_rgba(28,25,23,0.16)] backface-hidden">
          <div className="relative h-56 w-full overflow-hidden bg-linen">
            <img
              src={service.image}
              alt={service.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent" />
            <span
              className="absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow"
              style={{ backgroundColor: service.accentColor }}
            >
              {service.tag}
            </span>
            <span className="absolute right-3.5 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-ink backdrop-blur-sm">
              <RotateCw className="h-3 w-3 text-coral" />
              Flip 3D
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h3 className="font-display text-xl font-bold text-ink">
                {service.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink/65">
                {service.summary}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-ink/8 pt-3 text-xs font-bold">
              <span className="text-ink/55">{service.duration}</span>
              <span className="font-display text-lg text-coral">
                {service.price}
              </span>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-[1.85rem] border border-white/15 bg-gradient-to-br from-[#1E1A18] via-[#161311] to-[#2B201A] p-6 text-cream shadow-2xl backface-hidden"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-coral/20 px-2.5 py-1 text-[11px] font-bold text-coral">
                <Sparkles className="h-3 w-3" /> {service.duration}
              </span>
              <span className="font-display text-xl font-bold text-amber">
                {service.price}
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold text-cream">
              {service.title}
            </h3>

            <ul className="mt-4 space-y-2.5">
              {service.inclusions.map((inc) => (
                <li
                  key={inc}
                  className="flex items-start gap-2 text-xs text-cream/85"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sage/30 text-amber">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBook(service.title);
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-coral px-4 py-3 text-xs font-bold text-white shadow-lg shadow-coral/25 transition hover:bg-coral-dark"
          >
            <Calendar className="h-3.5 w-3.5" />
            Reserve {service.title}
          </button>
        </div>
      </div>
    </div>
  );
}
