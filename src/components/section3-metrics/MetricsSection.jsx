import { useEffect, useRef, useState } from "react";
import MetricBar from "./MetricBar";
import BenefitsGrid from "./BenefitsGrid";
import { TrendingUp, Sparkles, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';

const metrics = [
  {
    value: "10x",
    title: "Faster Screening",
    description:
      "AI parses and ranks 250+ applications per day vs 25 manually",
    color: "bg-blue-500",
  },
  {
    value: "70%",
    title: "Faster Time-to-Hire",
    description:
      "Average hiring timeline drops from 42 days to just 12 days",
    color: "bg-purple-400",
  },
  {
    value: "25x",
    title: "More Interview Capacity",
    description:
      "AI conducts 200+ automated screening interviews daily vs 8 manual calls",
    color: "bg-sky-300",
  },
  {
    value: "95%",
    title: "Application Completion",
    description:
      "Smart application forms reduce candidate drop-off dramatically",
    color: "bg-white border border-gray-200",
  },
  {
    value: "89%",
    title: "More Qualified Applications",
    description:
      "AI job description optimizer attracts higher-quality pipelines",
    color: "bg-teal-400",
  },
  {
    value: "80%",
    title: "Lower Recruitment Costs",
    description:
      "Vs traditional recruiting agencies and multiple software subscriptions",
    color: "bg-black",
  },
  {
    value: "50%",
    title: "Reduction in Bad Hires",
    description:
      "AI skills assessment and matching improves hiring accuracy",
    color: "bg-fuchsia-500",
  },
];

const MetricsSection = () => {
  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  
  const checkScrollPosition = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -400,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 400,
        behavior: 'smooth'
      });
    }
  };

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

 
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      checkScrollPosition();
      scrollContainer.addEventListener('scroll', checkScrollPosition);
      
      return () => {
        scrollContainer.removeEventListener('scroll', checkScrollPosition);
      };
    }
  }, []);

  return (
    <section 
      id="benefits"
      ref={sectionRef}
      className="w-full px-6 py-24 bg-linear-to-b from-light-secondary-bg via-light-bg to-light-secondary-bg relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-accent-2/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-accent-1/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className={`text-center max-w-4xl mx-auto mb-16 relative z-10 ${
        isVisible ? 'animate-fade-up' : 'opacity-0'
      }`}>
        <div className="flex items-center justify-center gap-2 mb-4">
          <TrendingUp className="w-8 h-8 text-light-primary animate-pulse" />
          <span className="text-sm font-bold text-light-primary uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            Proven Results
          </span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-dark-bg via-light-primary to-dark-bg bg-clip-text text-transparent mb-4">
          The RecruiterAI Advantage
        </h2>
        
        <p className="text-lg text-dark-secondary max-w-2xl mx-auto">
          Real metrics from companies that transformed their hiring with AI
          <span className="block mt-2 text-light-primary font-semibold">
            See the impact for yourself
          </span>
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-light-secondary-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-light-secondary-bg to-transparent z-10 pointer-events-none" />
        
        <div 
          ref={scrollContainerRef}
          className="overflow-x-auto scrollbar-hide pb-4"
        >
          <div className="flex gap-12 min-w-max px-8 py-8">
            {metrics.map((metric, index) => (
              <MetricBar key={index} {...metric} index={index} />
            ))}
          </div>
        </div>
      </div>

      <div className={`mt-8 flex items-center justify-center gap-3 ${
        isVisible ? 'animate-fade-up' : 'opacity-0'
      }`} style={{ animationDelay: '0.3s' }}>
        <button
          onClick={scrollLeft}
          disabled={!canScrollLeft}
          className={`p-2 rounded-full transition-all duration-300 ${
            canScrollLeft 
              ? 'bg-light-primary text-white hover:bg-light-primary/90 hover:scale-110 active:scale-95 cursor-pointer' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
          }`}
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-light-primary animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-light-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-light-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
        <p className="text-sm font-semibold text-dark-secondary flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          Scroll to explore all metrics
        </p>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-light-primary animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-light-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-light-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>

        <button
          onClick={scrollRight}
          disabled={!canScrollRight}
          className={`p-2 rounded-full transition-all duration-300 ${
            canScrollRight 
              ? 'bg-light-primary text-white hover:bg-light-primary/90 hover:scale-110 active:scale-95 cursor-pointer' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
          }`}
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <BenefitsGrid />
    </section>
  );
};

export default MetricsSection;
