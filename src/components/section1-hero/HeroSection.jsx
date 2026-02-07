import HeroContent from "./HeroContent";
import ConversationBubble from "./ConversationBubble";

// Profile images
import sarahImg from "../../assets/images/sarah.jpg";
import rahulImg from "../../assets/images/rahul.jpg";
import priyaImg from "../../assets/images/priya.jpg";
import amitImg from "../../assets/images/amit.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen bg-linear-to-br from-light-bg via-light-secondary-bg to-light-bg overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,oklch(0.7_0.05_250)_1px,transparent_1px)] bg-size-[50px_50px] opacity-20" />
        
        <div
          className="absolute top-[-20%] left-1/2 -translate-x-1/2
          w-225 h-225 rounded-full
          bg-accent-2/30 blur-[120px] animate-float"
        />

        <div
          className="absolute bottom-[-30%] left-1/2 -translate-x-1/2
          w-175 h-175 rounded-full
          bg-accent-1/30 blur-[120px] animate-float"
          style={{ animationDelay: '2s' }}
        />
        
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent-3/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-light-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '6s' }} />
        
        <div className="absolute top-32 right-1/4 w-2 h-2 bg-accent-1 rounded-full animate-pulse" />
        <div className="absolute bottom-40 left-1/3 w-2 h-2 bg-accent-2 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-accent-3 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-20 hidden lg:flex justify-between max-w-7xl mx-auto px-12 pt-28">
        <ConversationBubble
          name="Sarah K."
          role="Founder, TechStart"
          image={sarahImg}
          quote="Candidates wait weeks while I juggle everything. We keep losing great talent."
          rotate="-rotate-3"
          z="z-20"
        />

        <ConversationBubble
          name="Rahul M."
          role="Hiring Manager, GrowthCo"
          image={rahulImg}
          quote="200 applications. Skimmed 20. Hired on gut feeling. They quit in 2 months."
          rotate="rotate-2"
          z="z-10"
        />
      </div>

      <div className="relative z-30 flex flex-col items-center justify-center text-center px-6 py-4">
        <HeroContent />
      </div>

      <div className="relative z-20 hidden lg:flex justify-center gap-20 max-w-7xl mx-auto px-24 pb-20">
        <ConversationBubble
          name="Priya S."
          role="CEO, InnovateLabs"
          image={priyaImg}
          quote="I'm the CEO, product lead, and HR. There's no time to read resumes properly."
          rotate="rotate-2"
          z="z-10"
        />

        <ConversationBubble
          name="Amit T."
          role="Head of HR, ScaleUp"
          image={amitImg}
          quote="Our best candidate accepted another offer while we were still scheduling interviews."
          rotate="-rotate-3"
          z="z-20"
        />
      </div>

    </section>
  );
};

export default HeroSection;
