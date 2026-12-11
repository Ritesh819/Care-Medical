"use client";

import { motion } from "framer-motion";
import { PhoneCall, MapPinned, ClipboardCheck } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/storeData";

const WHY_ICONS = {
  "phone-call": PhoneCall,
  "map-pinned": MapPinned,
  "clipboard-check": ClipboardCheck,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#087F5B]">
            Convenient Local Access
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl">
            Why Choose Care Medical Store
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#172B24]/75">
            Straightforward store details, clear directions in Sewarhi, and
            direct contact options for your healthcare product enquiries.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, index) => {
            const Icon = WHY_ICONS[item.iconName] || ClipboardCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-emerald-950/8 bg-[#F0FDF4]/55 p-7 transition-all duration-200 hover:bg-[#F0FDF4] hover:border-[#087F5B]/25"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#087F5B] shadow-xs ring-1 ring-emerald-950/8">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-[#172B24]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#172B24]/75">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
