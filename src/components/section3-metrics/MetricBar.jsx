import { useEffect, useRef, useState } from 'react';
import { 
  Zap, 
  Clock, 
  Users, 
  CheckCircle, 
  Target, 
  TrendingDown, 
  Shield 
} from 'lucide-react';

const MetricBar = ({ value, title, description, color, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [height, setHeight] = useState(0);
  const barRef = useRef(null);

  const iconMap = {
    "Faster Screening": Zap,
    "Faster Time-to-Hire": Clock,
    "More Interview Capacity": Users,
    "Application Completion": CheckCircle,
    "More Qualified Applications": Target,
    "Lower Recruitment Costs": TrendingDown,
    "Reduction in Bad Hires": Shield,
  };

  const Icon = iconMap[title] || Zap;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
   
          setTimeout(() => {
            setHeight(100);
          }, index * 100);
        }
      },
      { threshold: 0.2 }
    );

    const currentRef = barRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [index]);

  const colorGradients = {
    "bg-blue-500": "from-blue-400 to-blue-600",
    "bg-purple-400": "from-purple-300 to-purple-500",
    "bg-sky-300": "from-sky-200 to-sky-400",
    "bg-white border border-gray-200": "from-gray-50 to-white border-2 border-accent-1",
    "bg-teal-400": "from-teal-300 to-teal-500",
    "bg-black": "from-gray-800 to-black",
    "bg-fuchsia-500": "from-fuchsia-400 to-fuchsia-600",
  };

  const gradient = colorGradients[color] || "from-blue-400 to-blue-600";

  return (
    <div 
      ref={barRef}
      className={`flex flex-col items-center text-center w-55 shrink-0 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      
      <div className="relative mb-4">
        <div className="absolute inset-0 bg-linear-to-r from-accent-1 to-accent-3 rounded-full blur-xl opacity-30 animate-pulse" />
        <div className="relative bg-linear-to-br from-light-primary to-accent-3 p-4 rounded-2xl shadow-lg">
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>

      <div className="text-4xl font-extrabold bg-linear-to-r from-light-primary via-accent-3 to-accent-2 bg-clip-text text-transparent mb-4 animate-fade-up">
        {value}
      </div>

      <div className="relative h-40 w-20 rounded-2xl bg-gray-100 overflow-hidden shadow-xl mb-6 group">
        <div 
          className={`absolute bottom-0 w-full rounded-2xl bg-linear-to-t ${gradient} transition-all duration-1000 ease-out shadow-lg`}
          style={{ height: `${height}%` }}
        >
          <div className="absolute inset-0 bg-linear-to-t from-transparent via-white/20 to-transparent animate-shimmer" />
          
          <div className="absolute -inset-1 bg-linear-to-t from-accent-1/50 to-accent-3/50 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
        </div>
        
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div 
              key={i} 
              className="absolute w-full border-t border-gray-200" 
              style={{ top: `${(i + 1) * 20}%` }}
            />
          ))}
        </div>
      </div>

      <h4 className="text-base font-bold text-dark-bg mb-3 leading-tight">
        {title}
      </h4>

      <p className="text-sm text-dark-secondary leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default MetricBar;
