"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  Sparkles,
  Pill,
  Activity,
  PlusSquare,
  ShieldPlus,
  ArrowUpRight,
} from "lucide-react";
import { HEALTHCARE_CATEGORIES } from "@/data/storeData";

const CATEGORY_ICONS = {
  "heart-pulse": HeartPulse,
  sparkles: Sparkles,
  pill: Pill,
  activity: Activity,
  cross: PlusSquare,
  "shield-plus": ShieldPlus,
};

export default function Categories() {
  return (
    <section
      id="categories"
      className="bg-[#F0FDF4]/80 py-16 sm:py-24 border-y border-emerald-950/6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#087F5B]">
            Healthcare Categories
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl">
            Healthcare Product Areas
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#172B24]/75">
            Illustrative healthcare categories to help guide your enquiries.
            Please contact Care Medical Store directly to confirm whether a
            specific medicine or item is currently available.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HEALTHCARE_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.iconName] || ShieldPlus;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-emerald-950/8 bg-white p-6 sm:p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#087F5B]/30 hover:shadow-lg hover:shadow-emerald-950/5"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B] transition-colors duration-200 group-hover:bg-[#087F5B] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-[#172B24]">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#172B24]/75">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-emerald-950/6">
                  <a
                    href="#enquiry"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] transition-colors group-hover:text-[#064E3B]"
                  >
                    <span>Enquire about availability</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
