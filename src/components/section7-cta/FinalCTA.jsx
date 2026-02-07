import Button from "../common/Button";
import { Rocket, Sparkles, ArrowRight, Users, Trophy, Zap } from 'lucide-react';

const FinalCTASection = () => {
  return (
    <section className="py-32 bg-linear-to-br from-light-primary via-accent-2 to-accent-3 relative overflow-hidden">
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-light-secondary-bg/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent-1/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-light-secondary-bg/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }} />
        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,oklch(1_0_0)_1px,transparent_1px)] bg-size-[40px_40px] opacity-10" />
        
        <div className="absolute top-20 right-1/4 w-2 h-2 bg-light-secondary-bg rounded-full animate-pulse" />
        <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-light-secondary-bg rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-light-secondary-bg rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">

        <div className="mb-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-secondary-bg/20 backdrop-blur-md border border-light-secondary-bg/30">
          <Rocket className="w-5 h-5 text-light-secondary-bg" />
          <span className="text-sm font-bold text-light-secondary-bg uppercase tracking-wider">Launch Your Success</span>
          <Sparkles className="w-5 h-5 text-light-secondary-bg" />
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-light-secondary-bg mb-6 leading-tight">
          Ready to Hire{' '}
          <span className="relative inline-block">
            <span className="relative z-10">Better</span>
            <div className="absolute -bottom-2 left-0 right-0 h-3 bg-light-secondary-bg/30 rounded-full blur-sm" />
          </span>
          , Faster?
        </h2>

        <p className="mt-6 text-xl sm:text-2xl text-light-secondary-bg/95 max-w-3xl mx-auto leading-relaxed font-medium">
          Join 500+ companies hiring smarter with AI
          <span className="block mt-3 text-lg text-light-secondary-bg/80">
            Start your journey to better recruitment today
          </span>
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-light-secondary-bg/10 backdrop-blur-sm border border-light-secondary-bg/20">
            <Users className="w-6 h-6 text-light-secondary-bg" />
            <div className="text-left">
              <p className="text-2xl font-bold text-light-secondary-bg">500+</p>
              <p className="text-xs text-light-secondary-bg/80">Companies</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-light-secondary-bg/10 backdrop-blur-sm border border-light-secondary-bg/20">
            <Trophy className="w-6 h-6 text-light-secondary-bg" />
            <div className="text-left">
              <p className="text-2xl font-bold text-light-secondary-bg">10k+</p>
              <p className="text-xs text-light-secondary-bg/80">Successful Hires</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-light-secondary-bg/10 backdrop-blur-sm border border-light-secondary-bg/20">
            <Zap className="w-6 h-6 text-light-secondary-bg" />
            <div className="text-left">
              <p className="text-2xl font-bold text-light-secondary-bg">70%</p>
              <p className="text-xs text-light-secondary-bg/80">Faster Hiring</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
          <button className="group px-8 py-4 bg-light-secondary-bg text-light-primary rounded-xl font-bold text-lg hover:bg-light-secondary transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2 cursor-pointer">
            Start Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          <button className="group px-8 py-4 border-2 border-light-secondary-bg text-light-secondary-bg rounded-xl font-bold text-lg hover:bg-light-secondary-bg/20 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2 cursor-pointer">
            Schedule Demo
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
          </button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-light-secondary-bg/80 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>14-day free trial</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Cancel anytime</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FinalCTASection;
