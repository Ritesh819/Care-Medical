"use client";

import { motion } from "framer-motion";
import { Star, MessageSquare, MapPin } from "lucide-react";
import { TRUST_CARDS } from "@/data/storeData";

const ICONS = {
  star: Star,
  "message-square": MessageSquare,
  "map-pin": MapPin,
};

export default function TrustSection() {
  return (
    <section
      aria-label="Verified store highlights"
      className="border-y border-emerald-950/8 bg-[#F0FDF4] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {TRUST_CARDS.map((card, index) => {
            const Icon = ICONS[card.iconName] || Star;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex items-start gap-4 rounded-2xl border border-emerald-950/8 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-emerald-950/5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-2xl font-bold tracking-tight text-[#064E3B]">
                    {card.value}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#172B24]">
                    {card.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#172B24]/65">
                    {card.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
