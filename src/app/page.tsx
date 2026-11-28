import { NavigationBar } from '../../components/NavigationBar';
import HeroSection from '../../components/HeroSection';
import Section from '../../components/section';

export default function Home() {
  return (
    <div>
      <NavigationBar />
      <main>
        <HeroSection />
        <Section />
      </main>
    </div>
  );
}