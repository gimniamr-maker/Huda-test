
import HeroSlider from '@/components/HeroSlider';
import HomeOverview from '@/components/HomeOverview';
import AboutUs from '@/components/AboutUs';
import Services from '@/components/Services';
import SuccessStories from '@/components/SuccessStories';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <HomeOverview />
      <AboutUs />
      <Services />
      <SuccessStories />
      <Blog />
      <Contact />
    </main>
  );
}
