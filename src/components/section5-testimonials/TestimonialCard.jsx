import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ quote, name, role, company, image, rating = 5 }) => {
  return (
    <div className="group bg-light-secondary-bg rounded-2xl p-7 border-2 border-accent-1/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
      
      <div className="absolute inset-0 bg-linear-to-br from-accent-1/5 via-accent-2/5 to-accent-3/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-linear-to-br from-accent-1/20 to-accent-2/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
        <Quote className="w-12 h-12 text-light-primary" />
      </div>

      <div className="relative z-10">
        <div className="flex gap-1 mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 text-amber-400 fill-amber-400 group-hover:scale-110 transition-transform duration-300"
              style={{ transitionDelay: `${i * 50}ms` }}
            />
          ))}
        </div>

        <p className="text-base text-dark-secondary leading-relaxed mb-6 group-hover:text-dark-bg transition-colors duration-300">
          "{quote}"
        </p>

        <div className="h-px bg-linear-to-r from-transparent via-accent-1/30 to-transparent mb-6 group-hover:via-light-primary/50 transition-colors duration-500" />

        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-light-primary to-accent-2 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
            <img
              src={image}
              alt={name}
              className="relative w-14 h-14 rounded-full object-cover border-2 border-accent-1/30 group-hover:border-light-primary/50 transition-all duration-500 group-hover:scale-110"
            />  
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-light-primary rounded-full flex items-center justify-center border-2 border-light-secondary-bg shadow-md group-hover:scale-110 transition-transform duration-300">
              <svg className="w-3 h-3 text-light-secondary-bg" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          <div className="flex-1">
            <p className="text-base font-bold text-dark-bg group-hover:text-light-primary transition-colors duration-300">
              {name}
            </p>
            <p className="text-sm text-dark-secondary group-hover:text-dark-bg transition-colors duration-300">
              {role}
            </p>
            <p className="text-xs text-light-primary font-semibold mt-0.5">
              {company}
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-16 h-16 bg-linear-to-tr from-accent-2/10 to-transparent rounded-tr-full group-hover:scale-150 transition-transform duration-500" />
    </div>
  );
};

export default TestimonialCard;
