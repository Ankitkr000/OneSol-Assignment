import Button from "../common/Button";
import { Sparkles, Zap, TrendingUp } from 'lucide-react';

const HeroContent = () => {
  return (
    <div className="text-center max-w-4xl mx-auto mt-40 md:mt-0">
      <div className="inline-flex items-center gap-2 px-5 py-0 rounded-full
        bg-linear-to-r from-accent-1/30 via-accent-2/30 to-accent-3/30 backdrop-blur-sm
        border border-accent-1/40 shadow-lg
        text-sm font-semibold text-dark-bg mb-4
        animate-fade-up -mt-5">
        <Zap className="w-4 h-4 text-light-primary" />
        AI-Powered Hiring Automation
        <Sparkles className="w-4 h-4 text-accent-2" />
      </div>

      <h1
        className="font-[Satoshi] font-black tracking-[-0.025em]
        text-5xl sm:text-6xl md:text-7xl
        animate-fade-up"
        style={{ animationDelay: '0.1s' }}
      >
        <span
          className="
            inline-block
            bg-linear-to-r from-dark-bg via-light-primary to-accent-3
            bg-clip-text text-transparent
            animate-gradient
            drop-shadow-[0_4px_30px_rgba(59,130,246,0.2)]
          "
        >
          Every Hire, Faster <br /> and Better
        </span>
      </h1>

      <div className="flex justify-center mt-2 animate-fade-up" style={{ animationDelay: '0.2s' }}>
        <div className="h-1.5 w-32 bg-linear-to-r from-transparent via-light-primary to-transparent rounded-full" />
      </div>

      <p className="mt-1 text-lg md:text-xl text-dark-secondary max-w-2xl mx-auto leading-relaxed
        animate-fade-up"
        style={{ animationDelay: '0.3s' }}>
Stop losing great candidates to slow, manual hiring processes. Let AI handle the heavy lifting while you focus on building your team.
      </p>

      {/* CTA with enhanced buttons */}
      <div className="mt-4 flex justify-center gap-4 flex-wrap animate-fade-up"
        style={{ animationDelay: '0.4s' }}>
        <Button variant="primary" className="group hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl">
          <span className="flex items-center gap-2">
            Start Hiring Smarter
            <TrendingUp className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </Button>
        <Button variant="outline" className="hover:scale-105 transition-transform duration-300">
          See How It Works
        </Button>
      </div>
    </div>
  );
};

export default HeroContent;
