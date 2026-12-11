"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Star, Clock } from "lucide-react";
import { STORE_INFO } from "@/data/storeData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F0FDF4]/85 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#D1FAE5]/45 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#087F5B]/15 bg-[#ECFDF5] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#064E3B]">
              <span
                className="h-2 w-2 rounded-full bg-[#087F5B]"
                aria-hidden="true"
              />
              <span>
                {STORE_INFO.category} • {STORE_INFO.shortLocation}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold tracking-tight text-[#172B24] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Your Neighbourhood{" "}
              <span className="text-[#087F5B]">Healthcare Store</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#172B24]/75 sm:text-lg">
              Explore healthcare essentials and connect with Care Medical Store
              for medicine availability enquiries and assistance.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
              <a
                href="#enquiry"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#087F5B] px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-[#087F5B]/20 transition-all duration-200 hover:bg-[#064E3B] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Contact Store</span>
              </a>

              <a
                href={STORE_INFO.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#087F5B]/25 bg-white px-7 py-3.5 text-base font-semibold text-[#064E3B] shadow-xs transition-all duration-200 hover:border-[#087F5B] hover:bg-[#F0FDF4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:ring-offset-2"
              >
                <MapPin className="h-4 w-4 text-[#087F5B]" aria-hidden="true" />
                <span>Get Directions</span>
                <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </a>
            </div>

            {/* Verified quick summary line */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-[#172B24]/75">
              <div className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#087F5B]" aria-hidden="true" />
                <span>
                  Listed closing time:{" "}
                  <strong className="font-semibold text-[#172B24]">
                    {STORE_INFO.listedClosingTime}
                  </strong>
                </span>
              </div>
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#087F5B]" aria-hidden="true" />
                <span>Azad Nagar, near BSNL Tower</span>
              </div>
            </div>
          </motion.div>

          {/* Right Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-emerald-950/10 bg-[#F0FDF4] shadow-xl shadow-emerald-950/10 aspect-[4/3]">
              <Image
                src="/images/hero-pharmacy.jpg"
                alt="Clean modern pharmacy interior and counter at Care Medical Store"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/30 via-transparent to-transparent"
              />
            </div>

            {/* Subtle Floating Information Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 rounded-2xl border border-emerald-950/10 bg-white/95 backdrop-blur-md px-5 py-4 shadow-lg shadow-emerald-950/10"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B]">
                  <Star
                    className="h-5 w-5 fill-[#087F5B] text-[#087F5B]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-[#172B24]">
                    {STORE_INFO.name}
                  </p>
                  <p className="text-sm font-semibold text-[#087F5B]">
                    {STORE_INFO.googleRatingNumeric} ★ Google Rating
                  </p>
                  <p className="text-xs text-[#172B24]/65">
                    {STORE_INFO.googleReviewsCount} Google Reviews •{" "}
                    {STORE_INFO.shortLocation}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
