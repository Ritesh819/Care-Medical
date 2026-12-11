"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, STORE_INFO } from "@/data/storeData";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-emerald-950/8"
          : "bg-white/90 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#172B24]/80 transition-colors hover:text-[#087F5B] focus:outline-none focus-visible:text-[#087F5B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#087F5B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#087F5B]/20 transition-all duration-200 hover:bg-[#064E3B] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Contact Us</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-emerald-950/10 bg-[#F0FDF4] text-[#064E3B] transition-colors hover:bg-[#D1FAE5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-emerald-950/10 bg-white md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1 px-4 py-4 sm:px-6"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#172B24] transition-colors hover:bg-[#F0FDF4] hover:text-[#087F5B]"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-emerald-950/10 flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#087F5B] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#064E3B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Us</span>
                </a>
                <p className="text-center text-xs text-[#172B24]/65">
                  Phone: {STORE_INFO.phoneDisplay} • Listed closing time:{" "}
                  {STORE_INFO.listedClosingTime}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
