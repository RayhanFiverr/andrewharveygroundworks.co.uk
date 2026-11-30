import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import Introduction from '@/components/home/Introduction';
import ServicesOverview from '@/components/home/ServicesOverview';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import FinalCTA from '@/components/home/FinalCTA';

export const metadata: Metadata = {
  title: 'Andrew Harvey Groundworks | Expert Groundworks & Civil Engineering, Kendal, Cumbria',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <ServicesOverview />
      <FeaturedProjects />
      <WhyChooseUs />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
