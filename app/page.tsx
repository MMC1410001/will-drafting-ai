import HeroSection from '@/components/home-v2/HeroSection';
import WhyWillMatters from '@/components/home-v2/WhyWillMatters';
import WillProcessCards from '@/components/home-v2/WillProcessCards';
import OfferingsSection from '@/components/home-v2/OfferingsSection';
import ReadinessQuiz from '@/components/home-v2/ReadinessQuiz';
import FaqSection from '@/components/home-v2/FaqSection';
import SecuritySection from '@/components/home-v2/SecuritySection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyWillMatters />
      <WillProcessCards />
      <OfferingsSection />
      <ReadinessQuiz />
      <FaqSection />
      <SecuritySection />
    </>
  );
}
