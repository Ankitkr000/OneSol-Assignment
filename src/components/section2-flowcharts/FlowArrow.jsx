import { ArrowDown, ArrowLeft, ArrowRight, MoveDown, MoveDownRight } from 'lucide-react';

const FlowArrow = ({ direction = "down" }) => {
  return (
    <div className="flex justify-center items-center py-1">
      {direction === "down" && (
        <div className="relative">
          <MoveDown className="w-5 h-5 text-light-primary animate-flow-arrow drop-shadow-lg" />
          <div className="absolute inset-0 bg-light-primary/30 blur-md animate-pulse" />
        </div>
      )}

      {direction === "diagonal-right" && (
        <div className="relative">
          <MoveDownRight className="w-6 h-6 text-light-primary animate-flow-arrow drop-shadow-lg" />
          <div className="absolute inset-0 bg-light-primary/30 blur-md animate-pulse" />
        </div>
      )}

      {direction === "left" && (
        <div className="relative">
          <ArrowLeft className="w-5 h-5 text-light-primary animate-pulse drop-shadow-lg" />
          <div className="absolute inset-0 bg-light-primary/30 blur-md" />
        </div>
      )}

      {direction === "right" && (
        <div className="relative">
          <ArrowRight className="w-5 h-5 text-light-primary animate-pulse drop-shadow-lg" />
          <div className="absolute inset-0 bg-light-primary/30 blur-md" />
        </div>
      )}
    </div>
  );
};

export default FlowArrow;
