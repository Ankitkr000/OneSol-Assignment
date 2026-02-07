import FAQItem from "./FAQItem";
import { MessageCircleQuestion, Sparkles, HelpCircle, Lightbulb } from 'lucide-react';

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-linear-to-b from-light-secondary-bg via-light-secondary-bg to-light-bg relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-accent-3/15 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-1/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-accent-2/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-accent-3/20 to-accent-1/20 border border-accent-3/30 backdrop-blur-sm">
            <MessageCircleQuestion className="w-4 h-4 text-light-primary" />
            <span className="text-sm font-semibold text-light-primary uppercase tracking-wider">Got Questions?</span>
            <HelpCircle className="w-4 h-4 text-accent-3" />
          </div>
        </div>

        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Lightbulb className="w-10 h-10 text-light-primary" />
            <h2 className="text-4xl md:text-5xl font-extrabold text-dark-bg">
              <span className="bg-linear-to-r from-light-primary via-accent-3 to-accent-1 bg-clip-text text-transparent">
                Frequently Asked
              </span>{' '}
              Questions
            </h2>
          </div>
          <p className="mt-4 text-lg md:text-xl text-dark-secondary max-w-3xl mx-auto leading-relaxed">
            Everything you need to know before getting started with RecruiterAI
            <span className="flex items-center justify-center gap-2 mt-2 text-light-primary font-semibold">
              <Sparkles className="w-4 h-4" />
              Clear answers to common questions
            </span>
          </p>
        </div>

        <div className="space-y-4">
          <FAQItem
            question="How does AI screening work?"
            answer="RecruiterAI uses AI to analyze resumes, match skills to job requirements, and rank candidates automatically. This helps you focus only on the most qualified applicants."
          />

          <FAQItem
            question="Does RecruiterAI integrate with our existing ATS?"
            answer="Yes. RecruiterAI integrates with most popular ATS platforms and can also work as a standalone hiring system if you don’t use an ATS today."
          />

          <FAQItem
            question="What's the pricing structure?"
            answer="We offer flexible pricing based on your hiring volume and team size. You can start with a free trial and upgrade as your hiring needs grow."
          />

          <FAQItem
            question="How long does setup take?"
            answer="Setup typically takes less than 30 minutes. You can create workflows, connect job boards, and start receiving applications the same day."
          />

          <FAQItem
            question="Is candidate data secure?"
            answer="Absolutely. RecruiterAI follows industry-standard security practices, including data encryption, secure storage, and strict access controls."
          />
        </div>

        <div className="mt-12 text-center p-8 rounded-2xl bg-linear-to-r from-light-primary/5 via-accent-2/5 to-accent-3/5 border border-accent-1/20 backdrop-blur-sm">
          <p className="text-base text-dark-bg font-semibold mb-3">
            Still have questions?
          </p>
          <p className="text-sm text-dark-secondary mb-4">
            Our team is here to help you find the perfect solution
          </p>
          <button className="px-6 py-3 bg-light-primary text-light-secondary-bg rounded-xl font-semibold hover:bg-light-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
