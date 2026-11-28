import { NavigationBar } from '../../components/NavigationBar';
import { Footer } from '../../components/Footer';
import HeroSection from '../../components/HeroSection';
import ServicesSection from '../../components/ServicesSection';
import WorksSection from '../../components/WorksSection';
import AboutSection from '../../components/AboutSection';
import ContactSection from '../../components/ContactSection';

export default function Home() {
  return (
    <div>
      <NavigationBar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WorksSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}