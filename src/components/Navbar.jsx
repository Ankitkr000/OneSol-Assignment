import { useState } from 'react';
import { Zap, TrendingUp, Users, MessageCircleQuestion, Sparkles, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4">
      <div
        className="
          relative
          flex items-center justify-between gap-12
          px-8 py-3
          rounded-full
          bg-light-secondary-bg/80 backdrop-blur-xl
          border-2 border-light-primary/30
          shadow-[0_8px_40px_0_rgba(59,130,246,0.15)]
          transition-all duration-500 ease-out
          hover:bg-light-secondary-bg/90 hover:border-light-primary/50
          hover:shadow-[0_12px_50px_0_rgba(59,130,246,0.25)]
          group
          overflow-hidden
        "
      >
        <div className="absolute inset-0 bg-linear-to-r from-accent-1/5 via-accent-2/5 to-accent-3/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-0 right-20 w-24 h-24 bg-accent-1/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10 flex items-center gap-2">
          <Zap className="w-5 h-5 text-light-primary group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
          <span className="font-bold text-xl tracking-tight bg-linear-to-r from-light-primary via-accent-1 to-accent-3 bg-clip-text text-transparent">
            RecruiterAI
          </span>
        </div>

        <div className="relative z-10 hidden lg:flex items-center gap-8 text-[13px] font-semibold text-dark-bg/70 uppercase tracking-wider">
          <a href="#features" className="flex items-center gap-1.5 hover:text-light-primary transition-all duration-300 relative group/link">
            <TrendingUp className="w-3.5 h-3.5 opacity-60 group-hover/link:opacity-100 group-hover/link:scale-110 transition-all duration-300" />
            Features
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-light-primary to-accent-1 transition-all duration-300 group-hover/link:w-full"></span>
          </a>
          <a
            href="#benefits"
            className="flex items-center gap-1.5 hover:text-light-primary transition-all duration-300 relative group/link whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 opacity-60 group-hover/link:opacity-100 group-hover/link:scale-110 transition-all duration-300" />
            Benefits
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-light-primary to-accent-2 transition-all duration-300 group-hover/link:w-full"></span>
          </a>
          <a href="#testimonials" className="flex items-center gap-1.5 hover:text-light-primary transition-all duration-300 relative group/link">
            <Users className="w-3.5 h-3.5 opacity-60 group-hover/link:opacity-100 group-hover/link:scale-110 transition-all duration-300" />
            Testimonials
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-light-primary to-accent-3 transition-all duration-300 group-hover/link:w-full"></span>
          </a>
          <a href="#faq" className="flex items-center gap-1.5 hover:text-light-primary transition-all duration-300 relative group/link">
            <MessageCircleQuestion className="w-3.5 h-3.5 opacity-60 group-hover/link:opacity-100 group-hover/link:scale-110 transition-all duration-300" />
            FAQ
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-accent-2 to-accent-3 transition-all duration-300 group-hover/link:w-full"></span>
          </a>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="relative z-10 lg:hidden p-2 text-dark-bg/70 hover:text-light-primary transition-all duration-300"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <button
          className="
            relative z-10
            hidden lg:flex items-center gap-2
            px-7 py-2.5 rounded-full
            bg-linear-to-r from-light-primary to-accent-1
            text-light-secondary-bg
            text-[13px] font-bold uppercase tracking-wide
            shadow-[0_4px_20px_0_rgba(59,130,246,0.5)]
            hover:shadow-[0_6px_30px_rgba(59,130,246,0.6)]
            hover:-translate-y-0.5 hover:scale-105
            transition-all duration-300
            active:translate-y-0 active:scale-95
            whitespace-nowrap
            cursor-pointer
            overflow-hidden
            group/btn
          "
        >
          <span className="absolute inset-0 bg-linear-to-r from-accent-2 to-accent-3 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
          <span className="relative z-10">Start Free Trial</span>
          <Sparkles className="relative z-10 w-4 h-4 group-hover/btn:rotate-12 group-hover/btn:scale-110 transition-all duration-300" />
        </button>

      </div>

      <div
        className={`
          fixed inset-x-0 top-24 lg:hidden
          bg-light-secondary-bg/95 backdrop-blur-xl
          border-2 border-light-primary/30
          rounded-3xl
          shadow-[0_20px_60px_0_rgba(59,130,246,0.2)]
          mx-4
          overflow-hidden
          transition-all duration-500 ease-out
          ${isMobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'}
        `}
      >
        <div className="relative p-6">
          <div className="absolute inset-0 bg-linear-to-br from-accent-1/5 via-accent-2/5 to-accent-3/5" />
          
          <div className="relative z-10 flex flex-col gap-4">
            <a
              href="#features"
              onClick={handleLinkClick}
              className="flex items-center gap-3 p-4 rounded-2xl bg-light-secondary-bg/50 hover:bg-light-secondary-bg border border-light-primary/20 hover:border-light-primary/50 transition-all duration-300 group/mobile"
            >
              <TrendingUp className="w-5 h-5 text-light-primary group-hover/mobile:scale-110 transition-all duration-300" />
              <span className="text-sm font-bold text-dark-bg uppercase tracking-wider">Features</span>
            </a>
            <a
              href="#benefits"
              onClick={handleLinkClick}
              className="flex items-center gap-3 p-4 rounded-2xl bg-light-secondary-bg/50 hover:bg-light-secondary-bg border border-light-primary/20 hover:border-light-primary/50 transition-all duration-300 group/mobile"
            >
              <Sparkles className="w-5 h-5 text-accent-2 group-hover/mobile:scale-110 transition-all duration-300" />
              <span className="text-sm font-bold text-dark-bg uppercase tracking-wider">Benefits</span>
            </a>
            <a
              href="#testimonials"
              onClick={handleLinkClick}
              className="flex items-center gap-3 p-4 rounded-2xl bg-light-secondary-bg/50 hover:bg-light-secondary-bg border border-light-primary/20 hover:border-light-primary/50 transition-all duration-300 group/mobile"
            >
              <Users className="w-5 h-5 text-accent-1 group-hover/mobile:scale-110 transition-all duration-300" />
              <span className="text-sm font-bold text-dark-bg uppercase tracking-wider">Testimonials</span>
            </a>
            <a
              href="#faq"
              onClick={handleLinkClick}
              className="flex items-center gap-3 p-4 rounded-2xl bg-light-secondary-bg/50 hover:bg-light-secondary-bg border border-light-primary/20 hover:border-light-primary/50 transition-all duration-300 group/mobile"
            >
              <MessageCircleQuestion className="w-5 h-5 text-accent-3 group-hover/mobile:scale-110 transition-all duration-300" />
              <span className="text-sm font-bold text-dark-bg uppercase tracking-wider">FAQ</span>
            </a>
            
            <button
              className="
                flex items-center justify-center gap-2
                mt-4 p-4 rounded-2xl
                bg-linear-to-r from-light-primary to-accent-1
                text-light-secondary-bg
                text-sm font-bold uppercase tracking-wide
                shadow-[0_8px_25px_0_rgba(59,130,246,0.4)]
                hover:shadow-[0_12px_35px_rgba(59,130,246,0.5)]
                hover:scale-105
                transition-all duration-300
                active:scale-95
                cursor-pointer
                overflow-hidden
                group/mobilebtn
              "
            >
              <span className="absolute inset-0 bg-linear-to-r from-accent-2 to-accent-3 opacity-0 group-hover/mobilebtn:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10">Start Free Trial</span>
              <Sparkles className="relative z-10 w-5 h-5 group-hover/mobilebtn:rotate-12 transition-all duration-300" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
