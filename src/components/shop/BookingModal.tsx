"use client";

import React, { useState } from "react";
import { X, Calendar, Sparkles, CheckCircle2 } from "lucide-react";

interface BookingModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export default function BookingModal({
  open,
  initialSubject,
  onClose,
}: BookingModalProps) {
  const [service, setService] = useState(
    initialSubject || "Hydro-Microbubble Full Spa"
  );
  const [petName, setPetName] = useState("");
  const [petSpecies, setPetSpecies] = useState("Dog");
  const [date, setDate] = useState("2026-12-20");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Book studio session"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-[2rem] border border-ink/10 bg-cream p-7 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink hover:bg-ink hover:text-white"
          aria-label="Close booking dialog"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/15 text-sage">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-ink">
              Studio Visit Confirmed
            </h3>
            <p className="mt-2 text-sm text-ink/70">
              We&apos;ve reserved <strong>{service}</strong> for{" "}
              <strong>{petName || "your companion"}</strong> ({petSpecies}) on{" "}
              <strong>{date}</strong>. A fear-free specialist will welcome you!
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 rounded-full bg-ink px-6 py-3 text-xs font-bold text-cream"
            >
              Back to Studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/15 px-3 py-1 text-xs font-semibold text-coral">
              <Sparkles className="h-3.5 w-3.5" />7 Years Fear-Free Certified
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-ink">
              Reserve a Studio Session
            </h3>
            <p className="mt-1 text-sm text-ink/65">
              Book a calm hydro-spa appointment, nutrition consultation, or
              companion meet-and-greet.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink/70 uppercase">
                  Experience
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-coral"
                >
                  <option>Hydro-Microbubble Full Spa</option>
                  <option>Holistic Nutrition Consultation</option>
                  <option>Companion Adoption Meet & Greet</option>
                  <option>Custom 3D Collar Sizing Session</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink/70 uppercase">
                    Pet Name
                  </label>
                  <input
                    type="text"
                    required
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    placeholder="e.g. Sunny"
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-coral"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink/70 uppercase">
                    Companion Type
                  </label>
                  <select
                    value={petSpecies}
                    onChange={(e) => setPetSpecies(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-coral"
                  >
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Bunny / Small Pet</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink/70 uppercase">
                  Preferred Date
                </label>
                <div className="relative mt-1.5">
                  <Calendar className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-ink/45" />
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-ink/15 bg-white py-2.5 pr-3.5 pl-10 text-sm text-ink outline-none focus:border-coral"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-2xl bg-coral py-3.5 text-sm font-bold text-white shadow-lg shadow-coral/25 transition hover:bg-coral-dark"
            >
              Confirm Studio Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
