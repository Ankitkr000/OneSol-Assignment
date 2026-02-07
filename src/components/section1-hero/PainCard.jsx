import { AlertCircle } from 'lucide-react';

const PainCard = ({ name, role, quote, image, className }) => {
  return (
    <div
      className={`
        absolute ${className}
        w-70 rounded-2xl
        bg-light-secondary-bg/90 backdrop-blur-lg
        border-2 border-accent-3/40
        shadow-[0_30px_80px_rgba(177,151,252,0.25)]
        p-4
        transition-all duration-500
        hover:-translate-y-3 hover:scale-[1.05]
        hover:shadow-[0_40px_100px_rgba(177,151,252,0.35)]
        hover:border-accent-3/60
        group
        relative overflow-hidden
      `}
    >
      <div className="absolute inset-0 bg-linear-to-br from-accent-3/5 to-accent-2/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 right-0 w-20 h-20 bg-accent-3/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-accent-3 to-accent-2 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
            <img
              src={image}
              alt={name}
              className="relative w-10 h-10 rounded-full object-cover border-2 border-accent-3/50 group-hover:border-accent-3 transition-all duration-500 group-hover:scale-110"
            />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-dark-bg group-hover:text-accent-3 transition-colors duration-300">{name}</p>
            <p className="text-xs text-dark-secondary">{role}</p>
          </div>
          <AlertCircle className="w-5 h-5 text-accent-3/70 group-hover:text-accent-3 group-hover:scale-110 transition-all duration-300" />
        </div>

        <div className="mt-3 relative">
          <div className="absolute -left-1 top-0 text-3xl text-accent-3/20 font-serif leading-none">"</div>
          <p className="text-sm text-dark-secondary leading-relaxed pl-4 group-hover:text-dark-bg transition-colors duration-300">
            {quote}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PainCard;
