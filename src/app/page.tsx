import { NavigationBar } from '../../components/NavigationBar';
import HeroSection from '../../components/HeroSection';

export default function Home() {
  return (
    <div className="">
      <NavigationBar />
      <main className="">
        <HeroSection />
      </main>
    </div>
  );
}