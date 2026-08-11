import HomeHero from '@/components/home/HomeHero';
import StudioIntro from '@/components/home/StudioIntro';
import Pillars from '@/components/sections/Pillars';
import ImageRail from '@/components/sections/ImageRail';
import Approach from '@/components/sections/Approach';
import Testimonials from '@/components/sections/Testimonials';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StudioIntro />
      <Pillars />
      <ImageRail />
      <Approach />
      <Testimonials />
    </>
  );
}
