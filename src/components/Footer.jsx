import Logo from "./Logo";
import { NAV_LINKS, STORE_INFO } from "@/data/storeData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#064E3B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-emerald-100/80">
              {STORE_INFO.name} — {STORE_INFO.category} in{" "}
              {STORE_INFO.shortLocation}. Listed closing time:{" "}
              {STORE_INFO.listedClosingTime}.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-emerald-200">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-emerald-50/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Phone */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-emerald-200">
              Store Details
            </h2>
            <address className="not-italic text-sm leading-relaxed text-emerald-50/80">
              {STORE_INFO.address}
            </address>
            <p className="text-sm">
              <span className="text-emerald-200/80">Phone: </span>
              <a
                href={STORE_INFO.phoneHref}
                className="font-semibold text-white hover:underline"
              >
                {STORE_INFO.phoneDisplay}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-emerald-100/70 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <p>
            Website demonstration for {STORE_INFO.name} — Enquiries by phone or
            WhatsApp only.
          </p>
        </div>
      </div>
    </footer>
  );
}
