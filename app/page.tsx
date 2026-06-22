import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { BackToTop } from "@/components/layout/BackToTop";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { PressBar } from "@/components/sections/PressBar";
import { About } from "@/components/sections/About";
import { Features } from "@/components/sections/Features";
import { LiveDemo } from "@/components/sections/LiveDemo";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { Founders } from "@/components/sections/Founders";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { WaitlistPopup } from "@/components/sections/WaitlistPopup";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <Hero />
        <StatsBar />
        <PressBar />
        <About />
        <Features />
        <LiveDemo />
        <TestimonialsCarousel />
        <Founders />
        <TrustBadges />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WaitlistPopup />
      <BackToTop />
      <MobileCTABar />
    </>
  );
}
