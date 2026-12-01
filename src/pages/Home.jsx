import SeoHead from '../components/common/SeoHead';
import HeroSection from '../components/home/HeroSection';
import ServiceHighlights from '../components/home/ServiceHighlights';
import AboutSection from '../components/home/AboutSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import BeforeAfterSection from '../components/home/BeforeAfterSection';
import WorkProcessSection from '../components/home/WorkProcessSection';
import IndustriesSection from '../components/home/IndustriesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FaqSection from '../components/home/FaqSection';
import LatestBlogsSection from '../components/home/LatestBlogsSection';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import { getLocalBusinessJsonLd } from '../utils/seo';

export default function Home() {
  return (
    <>
      <SeoHead
        title="Professional Deep Cleaning Services"
        description="DeepCleaningCare provides systematic residential, commercial, industrial, and healthcare deep cleaning services. A deeper clean. A healthier space."
        path="/"
        jsonLd={getLocalBusinessJsonLd()}
      />

      <HeroSection />
      <ServiceHighlights />
      <AboutSection />
      <WhyChooseUsSection />
      <BeforeAfterSection />
      <WorkProcessSection />
      <IndustriesSection />
      <TestimonialsSection />
      <FaqSection />
      <LatestBlogsSection />
      <FinalCtaBanner />
    </>
  );
}
