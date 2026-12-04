import { NavigationBar } from "../../../components/NavigationBar";
import { Footer } from "../../../components/Footer";
import HeroSection from "../../../components/HeroSection";
import ServicesSection from "../../../components/ServicesSection";
import WorksSection from "../../../components/WorksSection";
import AboutSection from "../../../components/AboutSection";
import ContactSection from "../../../components/ContactSection";
import FlightPath from "../../../components/FlightPath";

export default function Home() {
  return (
    <div>
      <NavigationBar />
      <main className="relative">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WorksSection />
        <ContactSection />
        <FlightPath />
      </main>
      <Footer />
    </div>
  );
}
