import BenefitCard from "./BenefitCard";
import { Zap, Clock, Users, CheckCircle, Award, DollarSign, Target } from 'lucide-react';

const BenefitsGrid = () => {
  return (
    <div className="mt-24 relative">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold bg-linear-to-r from-light-primary via-accent-1 to-accent-2 bg-clip-text text-transparent mb-3">
          Key Benefits at a Glance
        </h3>
        <p className="text-dark-secondary">Transforming recruitment with intelligent automation</p>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-light-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <BenefitCard
            title="Fast Resume Processing"
            description="10x Faster Resume Screening — AI parses and ranks 250+ applications per day vs 25 manually."
            borderColor="border-accent-1"
            gradient="bg-gradient-to-br from-accent-1 to-light-primary"
            icon={Zap}
          />

          <BenefitCard
            title="Quick Time-to-Hire"
            description="70% faster hiring — average timeline drops from 42 days to just 12 days."
            borderColor="border-accent-2"
            gradient="bg-gradient-to-br from-accent-2 to-accent-3"
            icon={Clock}
          />

          <BenefitCard
            title="Massive Capacity Increase"
            description="25x interview capacity — AI conducts 200+ automated screenings daily vs 8 manual calls."
            borderColor="border-accent-1"
            gradient="bg-gradient-to-br from-accent-1 to-sky-500"
            icon={Users}
          />

          <BenefitCard
            title="Less Drop-Off"
            description="95% application completion — smart forms dramatically reduce candidate drop-off."
            borderColor="border-light-secondary"
            gradient="bg-gradient-to-br from-light-secondary to-gray-400"
            icon={CheckCircle}
          />
        </div>

        {/* second row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 max-w-5xl mx-auto">
          <BenefitCard
            title="Better Applicants"
            description="89% more qualified applications — optimized job descriptions attract stronger pipelines."
            borderColor="border-accent-3"
            gradient="bg-gradient-to-br from-accent-3 to-accent-2"
            icon={Award}
          />

          <BenefitCard
            title="Lower Expenses"
            description="80% lower recruitment costs vs agencies and multiple software subscriptions."
            borderColor="border-dark-bg"
            gradient="bg-gradient-to-br from-dark-secondary-bg to-dark-bg"
            icon={DollarSign}
          />

          <BenefitCard
            title="Fewer Mistakes"
            description="50% reduction in bad hires — AI skill assessment improves hiring accuracy."
            borderColor="border-light-primary"
            gradient="bg-gradient-to-br from-light-primary to-accent-3"
            icon={Target}
          />
        </div>
      </div>
    </div>
  );
};

export default BenefitsGrid;
