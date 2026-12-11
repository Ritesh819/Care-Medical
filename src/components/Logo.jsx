import Link from "next/link";

export default function Logo({ variant = "dark", showSubtitle = true }) {
  const isLight = variant === "light";

  return (
    <Link
      href="#home"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] rounded-xl"
      aria-label="Care Medical Store Home"
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
          isLight
            ? "bg-white/15 ring-1 ring-white/25"
            : "bg-[#087F5B] shadow-sm shadow-[#087F5B]/20"
        }`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M10.5 4.5C10.5 3.67157 11.1716 3 12 3C12.8284 3 13.5 3.67157 13.5 4.5V10.5H19.5C20.3284 10.5 21 11.1716 21 12C21 12.8284 20.3284 13.5 19.5 13.5H13.5V19.5C13.5 20.3284 12.8284 21 12 21C11.1716 21 10.5 20.3284 10.5 19.5V13.5H4.5C3.67157 13.5 3 12.8284 3 12C3 11.1716 3.67157 10.5 4.5 10.5H10.5V4.5Z"
            fill={isLight ? "#A7F3D0" : "#FFFFFF"}
          />
          <circle
            cx="12"
            cy="12"
            r="2"
            fill={isLight ? "#064E3B" : "#087F5B"}
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-heading text-base sm:text-lg font-bold tracking-tight ${
            isLight ? "text-white" : "text-[#172B24]"
          }`}
        >
          Care Medical Store
        </span>
        {showSubtitle && (
          <span
            className={`text-[11px] font-medium tracking-wide uppercase ${
              isLight ? "text-emerald-200/80" : "text-[#087F5B]"
            }`}
          >
            Sewarhi, Uttar Pradesh
          </span>
        )}
      </span>
    </Link>
  );
}
