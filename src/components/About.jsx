"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { STORE_INFO } from "@/data/storeData";

export default function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="relative overflow-hidden rounded-3xl border border-emerald-950/10 bg-[#F0FDF4] shadow-lg shadow-emerald-950/8 aspect-[4/3]">
              <Image
                src="/images/about-pharmacy.jpg"
                alt="Organized healthcare and wellness shelf display inside Care Medical Store"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 order-1 lg:order-2 space-y-6"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#087F5B]">
              About the Store
            </p>

            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl">
              Your Local Pharmacy in Sewarhi
            </h2>

            <p className="text-base leading-relaxed text-[#172B24]/75 sm:text-lg">
              Care Medical Store serves residents in Sewarhi and nearby areas as
              a local medical supply store. Customers can visit the store in
              Azad Nagar or reach out directly by phone or WhatsApp to enquire
              about medicine and healthcare product availability.
            </p>

            <p className="text-base leading-relaxed text-[#172B24]/75">
              Whether you need directions to our store near BSNL Tower on
              Mehadiya Road (Tamkuhi - Seorahi Road) or want to confirm
              availability before stepping out, you can connect with us easily
              using the verified store details below.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-emerald-950/8 bg-[#F0FDF4] p-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#064E3B]">
                  <MapPin className="h-4 w-4 text-[#087F5B]" aria-hidden="true" />
                  <span>Store Landmark</span>
                </div>
                <p className="mt-1.5 text-sm text-[#172B24]/75">
                  Near BSNL Tower, Azad Nagar, Sewarhi, UP 274406
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-950/8 bg-[#F0FDF4] p-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#064E3B]">
                  <Clock className="h-4 w-4 text-[#087F5B]" aria-hidden="true" />
                  <span>Listed Closing Time</span>
                </div>
                <p className="mt-1.5 text-sm text-[#172B24]/75">
                  Closes at {STORE_INFO.listedClosingTime}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#087F5B] transition-colors hover:text-[#064E3B]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {STORE_INFO.phoneDisplay} for store enquiries</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
