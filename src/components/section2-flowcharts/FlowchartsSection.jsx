import { useEffect, useRef, useState } from "react";
import FlowchartCard from "./FlowchartCard";
import { Sparkles, Workflow } from 'lucide-react';

const FlowchartsSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section 
      id="features"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-light-bg via-light-secondary-bg to-light-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-1/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-3/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-2/10 rounded-full blur-3xl" />
      </div>

      <div className={`max-w-6xl mx-auto text-center px-4 relative z-10 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
        <div className="flex items-center justify-center gap-2 mb-4">
          <Workflow className="w-8 h-8 text-light-primary animate-pulse" />
          <span className="text-sm font-bold text-light-primary uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            AI-Powered Workflows
          </span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark-bg bg-gradient-to-r from-dark-bg via-light-primary to-dark-bg bg-clip-text">
          AI Recruiting Software That Works Like Your Own HR Team
        </h2>

        <p className="mt-6 text-base sm:text-lg text-dark-secondary max-w-2xl mx-auto leading-relaxed">
          Build custom hiring workflows in minutes. No coding required.
          <span className="block mt-2 text-light-primary font-semibold">
            Experience the future of recruitment automation
          </span>
        </p>
      </div>

      <div className="mt-20 max-w-[1400px] mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className={isVisible ? 'animate-scroll-fade-in' : 'opacity-0'} style={{ animationDelay: '0.1s' }}>
              <FlowchartCard
                title="Automated Screening & Scheduling"
                label="Screen Faster"
                type="screening"
              />
            </div>

            <div className={isVisible ? 'animate-scroll-fade-in' : 'opacity-0'} style={{ animationDelay: '0.2s' }}>
              <FlowchartCard
                title="Multi-Stage Interview Automation"
                label="Hire Faster"
                type="interview"
              />
            </div>

            <div className={isVisible ? 'animate-scroll-fade-in' : 'opacity-0'} style={{ animationDelay: '0.3s' }}>
              <FlowchartCard
                title="Passive Candidate Re-engagement"
                label="Build Pipeline"
                type="reengage"
              />
            </div>
        </div>
      </div>

      <div className={`mt-16 text-center relative z-10 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
        <p className="text-lg text-dark-bg font-semibold mb-4">
          Ready to transform your recruitment process?
        </p>
        <button className="px-8 py-3 bg-gradient-to-r from-light-primary to-accent-3 text-white font-bold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto">
          <Sparkles className="w-5 h-5" />
          Start Building Your Workflow
        </button>
      </div>
    </section>
  );
};

export default FlowchartsSection;
