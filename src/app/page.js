import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import About from "@/components/About";
import Categories from "@/components/Categories";
import WhyChooseUs from "@/components/WhyChooseUs";
import EnquirySection from "@/components/EnquirySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#172B24]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustSection />
        <About />
        <Categories />
        <WhyChooseUs />
        <EnquirySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
