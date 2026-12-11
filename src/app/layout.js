import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://care-medical-store.vercel.app"
  ),
  title: "Care Medical Store | Pharmacy in Sewarhi, Uttar Pradesh",
  description:
    "Find Care Medical Store in Sewarhi, Uttar Pradesh. View store information, location and contact details, and enquire about healthcare product availability.",
  keywords: [
    "Care Medical Store",
    "Medical Supply Store Sewarhi",
    "Pharmacy in Sewarhi",
    "Sewarhi Uttar Pradesh 274406",
    "Azad Nagar Sewarhi Medical Store",
  ],
  openGraph: {
    title: "Care Medical Store | Pharmacy in Sewarhi, Uttar Pradesh",
    description:
      "Find Care Medical Store in Sewarhi, Uttar Pradesh. View store information, location and contact details, and enquire about healthcare product availability.",
    type: "website",
    locale: "en_IN",
    siteName: "Care Medical Store",
    images: [
      {
        url: "/images/hero-pharmacy.jpg",
        width: 1200,
        height: 900,
        alt: "Care Medical Store modern pharmacy counter and healthcare shelves",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Care Medical Store | Pharmacy in Sewarhi, Uttar Pradesh",
    description:
      "Find Care Medical Store in Sewarhi, Uttar Pradesh. View store information, location and contact details, and enquire about healthcare product availability.",
    images: ["/images/hero-pharmacy.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-white text-[#172B24] antialiased selection:bg-[#D1FAE5] selection:text-[#064E3B]">
        {children}
      </body>
    </html>
  );
}
