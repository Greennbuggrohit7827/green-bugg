"use client";

import { useState } from "react";
import { User, Phone, ChevronDown } from "lucide-react";
import { cities } from "@/data/content";

export default function ConsultationForm() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Hook this up to your backend / form service of choice.
    setTimeout(() => setSubmitting(false), 800);
  }

  return (
    <div className="relative overflow-hidden rounded-[32px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
      <div className="absolute -top-4 right-5">
        <div className="rounded-bl-3xl rounded-tr-3xl rounded-tl-3xl bg-gold-500 px-7 py-3 shadow-lg">
          <span className="text-base font-semibold text-white">
            Get Free Consultation
          </span>
        </div>
      </div>

      <div className="px-8 pb-10 pt-12">
        <h2 className="mb-10 text-xl font-bold leading-tight text-[#14274E]">
          Get a Free Consultation
        </h2>

        <form className="space-y-8" onSubmit={handleSubmit}>
          <div className="relative">
            <User
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              className="h-14 w-full rounded-2xl border border-[#1F3B6D] px-12 text-sm outline-none transition-all duration-300 placeholder:text-sm placeholder:text-gray-400 focus:border-gold-500"
              placeholder="Full Name"
              type="text"
              name="fullName"
              required
            />
          </div>

          <div className="relative">
            <Phone
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              className="h-14 w-full rounded-2xl border border-[#1F3B6D] px-12 text-sm outline-none transition-all duration-300 placeholder:text-sm placeholder:text-gray-400 focus:border-gold-500"
              placeholder="Phone Number"
              type="tel"
              name="phone"
              required
            />
          </div>

          <div className="relative">
            <Phone
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              className="h-14 w-full appearance-none rounded-2xl border border-[#1F3B6D] bg-white px-12 text-sm outline-none transition-all duration-300 focus:border-gold-500"
              name="city"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select City
              </option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 h-16 w-full rounded-2xl bg-gold-500 text-lg font-semibold uppercase tracking-wide text-white transition duration-300 hover:bg-gold-600 disabled:opacity-70"
          >
            {submitting ? "Sending..." : "LET'S BUILD YOUR DREAM"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            🔒 Your information is 100% secure.
          </p>
        </div>
      </div>
    </div>
  );
}
