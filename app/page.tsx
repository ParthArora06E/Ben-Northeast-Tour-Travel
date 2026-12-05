import dynamic from 'next/dynamic';
import HeroCarousel from '@/components/HeroCarousel';
import TrustLineSection from '@/components/sections/TrustLineSection';

const DestinationsEditorialSection = dynamic(
  () => import('@/components/sections/DestinationsEditorialSection')
);
const PackagesScrollerSection = dynamic(
  () => import('@/components/sections/PackagesScrollerSection')
);
const SeasonAccordionPanels = dynamic(
  () => import('@/components/sections/SeasonAccordionPanels')
);
const ServicesHairlineSection = dynamic(
  () => import('@/components/sections/ServicesHairlineSection')
);
const WhyUsEditorialSection = dynamic(
  () => import('@/components/sections/WhyUsEditorialSection')
);
const ReviewsPullQuoteSection = dynamic(
  () => import('@/components/sections/ReviewsPullQuoteSection')
);
const JournalSection = dynamic(() => import('@/components/sections/JournalSection'));
const FinalCtaSection = dynamic(() => import('@/components/sections/FinalCtaSection'));

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <TrustLineSection />
      <DestinationsEditorialSection />
      <PackagesScrollerSection />
      <SeasonAccordionPanels />
      <ServicesHairlineSection />
      <WhyUsEditorialSection />
      <ReviewsPullQuoteSection />
      <JournalSection />
      <FinalCtaSection />
    </>
  );
}
