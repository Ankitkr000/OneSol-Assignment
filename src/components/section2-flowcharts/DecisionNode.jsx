import { Zap } from 'lucide-react';

const DecisionNode = ({ text }) => {
  return (
    <div className="relative flex justify-center items-center w-32 h-32">
      {/* Diamond shape*/}
      <div className="absolute w-28 h-28 rotate-45 border-2 border-accent-3 rounded-md bg-gradient-to-br from-light-primary/10 via-accent-3/20 to-accent-2/10 shadow-lg backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-3 to-accent-1 opacity-0 hover:opacity-20 blur-md transition-opacity rounded-md" />
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center gap-0.5">
        <Zap className="w-3.5 h-3.5 text-accent-3" />
        <span className="text-[10px] font-bold text-dark-bg text-center whitespace-nowrap leading-tight">
          {text}
        </span>
      </div>
      
      <div className="absolute w-32 h-32 rotate-45 border border-accent-3/30 animate-pulse-glow -z-10" />
    </div>
  );
};

export default DecisionNode;
