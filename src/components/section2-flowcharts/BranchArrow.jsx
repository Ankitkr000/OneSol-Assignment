import { Check, X } from 'lucide-react';

const BranchArrow = () => {
  return (
    <div className="col-span-3 flex justify-center items-start gap-24 mt-2">
      
      <div className="flex flex-col items-center group">
        <div className="flex items-center gap-1 mb-1.5 px-2 py-0.5 rounded-full bg-green-100 border border-green-300 shadow-sm">
          <Check className="w-3 h-3 text-green-600" />
          <span className="text-xs font-semibold text-green-700">YES</span>
        </div>
        <div className="w-0.5 h-8 bg-gradient-to-b from-green-400 to-transparent rotate-[45deg] origin-top animate-draw-branch shadow-sm" />
      </div>

      <div className="flex flex-col items-center group">
        <div className="flex items-center gap-1 mb-1.5 px-2 py-0.5 rounded-full bg-red-100 border border-red-300 shadow-sm">
          <X className="w-3 h-3 text-red-600" />
          <span className="text-xs font-semibold text-red-700">NO</span>
        </div>
        <div className="w-0.5 h-8 bg-gradient-to-b from-red-400 to-transparent rotate-[-45deg] origin-top animate-draw-branch shadow-sm" />
      </div>

    </div>
  );
};

export default BranchArrow;
