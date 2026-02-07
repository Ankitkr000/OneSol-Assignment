import Navbar from "../components/Navbar";
import HeroSection from "../components/section1-hero/HeroSection";
import FlowchartsSection from "../components/section2-flowcharts/FlowchartsSection";
import MetricsSection from "../components/section3-metrics/MetricsSection";
import PlatformsSection from "../components/section4-platforms/PlatformsSection";
import TestimonialsSection from "../components/section5-testimonials/TestimonialsSection";
import FAQSection from "../components/section6-faq/FAQSection";
import FinalCTASection from "../components/section7-cta/FinalCTA";

const Home = () => {
  return (
    <>
      <Navbar/>
      <HeroSection />
      <FlowchartsSection/>
      <MetricsSection/>
      <PlatformsSection/>
      <TestimonialsSection/>
      <FAQSection/>
      <FinalCTASection/>
    </>
  );
};

export default Home;
