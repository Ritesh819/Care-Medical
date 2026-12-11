"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  Building2,
} from "lucide-react";
import { STORE_INFO } from "@/data/storeData";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-emerald-950/8 bg-[#F0FDF4]/70 py-16 sm:py-24"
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
            Location & Contact
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl">
            Visit or Contact Care Medical Store
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#172B24]/75">
            Find our verified store address in Sewarhi, Uttar Pradesh, or
            connect directly by phone or WhatsApp.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-emerald-950/10 bg-white p-7 sm:p-10 shadow-sm"
          >
            <div className="space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#087F5B]">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STORE_INFO.category}</span>
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold text-[#172B24]">
                  {STORE_INFO.name}
                </h3>
              </div>

              <div className="space-y-5 border-t border-emerald-950/8 pt-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#172B24]/55">
                      Address
                    </p>
                    <p className="mt-1 text-base leading-relaxed text-[#172B24]">
                      Mehadiya Road, Tamkuhi - Seorahi Road,
                      <br />
                      Near BSNL Tower, Azad Nagar,
                      <br />
                      Sewarhi, Uttar Pradesh 274406, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#172B24]/55">
                      Phone
                    </p>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="mt-1 inline-block text-lg font-semibold text-[#087F5B] hover:text-[#064E3B]"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#087F5B]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#172B24]/55">
                      Listed Closing Time
                    </p>
                    <p className="mt-1 text-base font-medium text-[#172B24]">
                      {STORE_INFO.listedClosingTime}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-emerald-950/8 pt-7">
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-[#087F5B] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#064E3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={STORE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-[#ECFDF5] border border-[#087F5B]/20 px-6 py-3 text-sm font-semibold text-[#064E3B] transition-all duration-200 hover:bg-[#D1FAE5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:ring-offset-2"
              >
                <MessageCircle
                  className="h-4 w-4 text-[#087F5B]"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>

              <a
                href={STORE_INFO.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-emerald-950/15 bg-white px-6 py-3 text-sm font-semibold text-[#172B24] transition-all duration-200 hover:border-[#087F5B] hover:bg-[#F0FDF4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:ring-offset-2"
              >
                <Navigation
                  className="h-4 w-4 text-[#087F5B]"
                  aria-hidden="true"
                />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          {/* Landmarks & Google Maps Directions Panel (no invented coordinates) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-emerald-950/10 bg-white p-7 sm:p-10 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-xl font-bold text-[#172B24]">
                  Location Landmarks
                </h3>
                <span className="rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#087F5B]">
                  PIN 274406
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#172B24]/70">
                Use the verified address landmarks below or open Google Maps for
                turn-by-turn directions to the store.
              </p>

              <dl className="mt-6 space-y-4">
                <div className="rounded-2xl bg-[#F0FDF4] p-4 border border-emerald-950/6">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#087F5B]">
                    Road
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#172B24]">
                    Mehadiya Road, Tamkuhi - Seorahi Road
                  </dd>
                </div>

                <div className="rounded-2xl bg-[#F0FDF4] p-4 border border-emerald-950/6">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#087F5B]">
                    Nearby Landmark
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#172B24]">
                    Near BSNL Tower, Azad Nagar
                  </dd>
                </div>

                <div className="rounded-2xl bg-[#F0FDF4] p-4 border border-emerald-950/6">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#087F5B]">
                    Town & State
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#172B24]">
                    Sewarhi, Uttar Pradesh 274406, India
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <a
                href={STORE_INFO.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#087F5B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:ring-offset-2"
              >
                <MapPin className="h-4 w-4 text-[#A7F3D0]" aria-hidden="true" />
                <span>Open Directions in Google Maps</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
