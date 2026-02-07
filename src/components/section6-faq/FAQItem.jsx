import { useState } from "react";
import { Plus, Minus, ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`group border-2 rounded-2xl p-6 bg-light-secondary-bg cursor-pointer transition-all duration-500 hover:shadow-xl relative overflow-hidden ${
        open 
          ? 'border-light-primary shadow-lg' 
          : 'border-accent-1/30 hover:border-light-primary/50 shadow-md'
      }`}
      onClick={() => setOpen(!open)}
    >
      <div className={`absolute inset-0 bg-linear-to-r from-accent-1/5 to-accent-3/5 transition-opacity duration-500 ${
        open ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
      }`} />

      <div className={`absolute top-0 right-0 w-20 h-20 bg-linear-to-bl from-light-primary/10 to-transparent rounded-bl-full transition-all duration-500 ${
        open ? 'scale-150' : 'scale-100 group-hover:scale-125'
      }`} />

      <div className="relative z-10">
        <div className="flex justify-between items-start gap-4">
          <h4 className={`text-base md:text-lg font-bold transition-colors duration-300 ${
            open ? 'text-light-primary' : 'text-dark-bg group-hover:text-light-primary'
          }`}>
            {question}
          </h4>

          <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
            open 
              ? 'bg-light-primary text-light-secondary-bg rotate-180 scale-110' 
              : 'bg-accent-1/20 text-light-primary group-hover:bg-accent-1/40 group-hover:scale-110'
          }`}>
            {open ? (
              <Minus className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </div>
        </div>

        <div className={`overflow-hidden transition-all duration-500 ${
          open ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
        }`}>
          <div className="h-px bg-linear-to-r from-transparent via-accent-1/30 to-transparent mb-4" />
          <p className="text-sm md:text-base text-dark-secondary leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQItem;
