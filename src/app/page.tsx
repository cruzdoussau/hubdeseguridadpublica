import { Header } from "../components/layout/header";
import { Footer } from "../components/layout/footer";

import { HeroSection } from "../components/sections/HeroSection";
import { AboutSection } from "../components/sections/Aboutsection";
import { PillarsSection } from "../components/sections/PillarsSection";
import { JoinHubSection } from "../components/sections/JoinHubSection";
import { AlliesSection } from "../components/sections/AlliesSection";
import { ServicesSection } from "../components/sections/ServicesSection";
import { NewsSection } from "../components/sections/NewsSection";
import { ContactSection } from "../components/sections/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <Header />
      <HeroSection />
      <AboutSection />
      <PillarsSection />
      <JoinHubSection />
      <AlliesSection />
      <ServicesSection />
      <NewsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}