    import TestimonialCard from "./TestimonialCard";
import { Quote, Users, Sparkles, Star } from 'lucide-react';


import rahulImg from "/avatars/rahul.jpg";
import priyaImg from "/avatars/priya.jpg";
import amitImg from "/avatars/amit.jpg";

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-linear-to-b from-light-bg via-light-secondary-bg to-light-secondary-bg relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent-2/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent-1/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-accent-3/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-accent-2/20 to-accent-3/20 border border-accent-2/30 backdrop-blur-sm">
            <Users className="w-4 h-4 text-light-primary" />
            <span className="text-sm font-semibold text-light-primary uppercase tracking-wider">Customer Stories</span>
            <Star className="w-4 h-4 text-accent-2 fill-accent-2" />
          </div>
        </div>

        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Quote className="w-10 h-10 text-light-primary opacity-50" />
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-bg">
              Trusted by{' '}
              <span className="bg-linear-to-r from-light-primary via-accent-2 to-accent-3 bg-clip-text text-transparent">
                Growing Teams
              </span>
            </h2>
            <Quote className="w-10 h-10 text-accent-2 opacity-50 rotate-180" />
          </div>
          <p className="mt-4 text-lg md:text-xl text-dark-secondary max-w-3xl mx-auto leading-relaxed">
            See how founders and hiring managers use RecruiterAI to hire faster and smarter
            <span className="flex items-center justify-center gap-2 mt-2 text-light-primary font-semibold">
              <Sparkles className="w-4 h-4" />
              Real results from real companies
            </span>
          </p>

          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-light-secondary-bg/80 backdrop-blur-sm shadow-md border border-accent-1/20">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-dark-bg">4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-light-secondary-bg/80 backdrop-blur-sm shadow-md border border-accent-2/20">
              <Users className="w-5 h-5 text-light-primary" />
              <span className="text-sm font-bold text-dark-bg">500+ Companies</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-light-secondary-bg/80 backdrop-blur-sm shadow-md border border-accent-3/20">
              <Sparkles className="w-5 h-5 text-accent-3" />
              <span className="text-sm font-bold text-dark-bg">10k+ Hires</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <TestimonialCard
            quote="We went from 6 weeks to hire a developer to just 10 days. RecruiterAI handled everything from screening to scheduling. Game changer for our 5-person startup."
            name="Rahul Mehta"
            role="Founder"
            company="TechStart Solutions"
            image={rahulImg}
            rating={5}
          />

          <TestimonialCard
            quote="As a hiring manager, I finally stopped drowning in resumes. The AI screening is scary good and saved us hours every week."
            name="Priya Sharma"
            role="Head of People"
            company="InnovateLabs"
            image={priyaImg}
            rating={5}
          />

          <TestimonialCard
            quote="We reduced bad hires by focusing only on qualified candidates. RecruiterAI made our hiring process structured and predictable."
            name="Amit Verma"
            role="CEO"
            company="ScaleUp Ventures"
            image={amitImg}
            rating={5}
          />

        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
