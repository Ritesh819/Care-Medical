"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { STORE_INFO } from "@/data/storeData";

export default function EnquirySection() {
  return (
    <section id="enquiry" className="bg-white pb-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-[#064E3B] text-white shadow-xl shadow-emerald-950/15"
        >
          {/* Subtle decorative soft mint circle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#087F5B]/45 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 p-7 sm:p-12 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Text & Buttons */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                <span>Medicine Availability Enquiry</span>
              </div>

              <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Looking for a Medicine?
              </h2>

              <p className="max-w-xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
                Contact Care Medical Store to enquire about medicine
                availability.
              </p>

              <p className="max-w-xl text-sm leading-relaxed text-emerald-100/75">
                Reach out directly via WhatsApp or telephone before visiting
                the store. This service is for availability enquiries only.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href={STORE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#D1FAE5] px-7 py-3.5 text-base font-semibold text-[#064E3B] shadow-sm transition-all duration-200 hover:bg-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#064E3B]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#064E3B]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call Store</span>
                </a>
              </div>
            </div>

            {/* Clean Visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#087F5B]/30 aspect-[4/3] shadow-lg">
                <Image
                  src="/images/enquiry-care.jpg"
                  alt="Home healthcare essentials including digital thermometer, blood pressure monitor, and first aid kit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
