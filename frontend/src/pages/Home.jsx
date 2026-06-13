import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import SocialProof from "@/sections/SocialProof";
import About from "@/sections/About";
import Services from "@/sections/Services";
import WhyUs from "@/sections/WhyUs";
import Testimonials from "@/sections/Testimonials";
import Gallery from "@/sections/Gallery";
import BeforeAfter from "@/sections/BeforeAfter";
import SpecialOffer from "@/sections/SpecialOffer";
import VIPMembership from "@/sections/VIPMembership";
import Booking from "@/sections/Booking";
import FAQ from "@/sections/FAQ";
import FinalCTA from "@/sections/FinalCTA";
import Footer from "@/sections/Footer";
import FloatingMobileCTA from "@/components/FloatingMobileCTA";
import ExitIntentPopup from "@/components/ExitIntentPopup";

export default function Home() {
  return (
    <div data-testid="home-page" className="min-h-screen bg-warm text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <About />
        <Services />
        <WhyUs />
        <Testimonials />
        <Gallery />
        <BeforeAfter />
        <SpecialOffer />
        <VIPMembership />
        <Booking />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingMobileCTA />
      <ExitIntentPopup />
    </div>
  );
}
