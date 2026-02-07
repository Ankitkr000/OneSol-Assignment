import LogoMarquee from "./LogoMarquee";
import { Globe2, Sparkles, Zap } from 'lucide-react';

const PlatformsSection = () => {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-light-bg via-light-secondary-bg to-white overflow-hidden relative">
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-accent-1/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-2/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-light-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="text-center mb-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent-1/20 to-accent-2/20 border border-accent-1/30 backdrop-blur-sm">
          <Globe2 className="w-4 h-4 text-light-primary" />
          <span className="text-sm font-semibold text-light-primary uppercase tracking-wider">Global Integration</span>
          <Sparkles className="w-4 h-4 text-accent-2" />
        </div>
      </div>
      
      <div className="text-center max-w-4xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-dark-bg mb-4 leading-tight">
          Post Once,{' '}
          <span className="bg-linear-to-r from-light-primary via-accent-2 to-accent-3 bg-clip-text text-transparent">
            Reach Everywhere
          </span>
        </h2>
        <p className="mt-4 text-lg md:text-xl text-dark-secondary max-w-2xl mx-auto leading-relaxed">
          RecruiterAI automatically syncs your job postings across all major platforms — 
          <span className="font-semibold text-light-primary"> saving you hours of manual work</span>
        </p>
        
        <div className="flex items-center justify-center gap-8 mt-8 flex-wrap">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-md">
            <Zap className="w-5 h-5 text-light-primary" />
            <span className="text-sm font-bold text-dark-bg">10+ Platforms</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-md">
            <Sparkles className="w-5 h-5 text-accent-2" />
            <span className="text-sm font-bold text-dark-bg">One-Click Sync</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-md">
            <Globe2 className="w-5 h-5 text-accent-3" />
            <span className="text-sm font-bold text-dark-bg">Global Reach</span>
          </div>
        </div>
      </div>

      <div className="mt-16 relative z-10">
        <LogoMarquee />
      </div>

      <div className="mt-12 text-center relative z-10">
        <p className="text-sm text-dark-secondary/70 font-medium">
          Trusted by leading recruitment teams worldwide
        </p>
      </div>
    </section>
  );
};

export default PlatformsSection;
