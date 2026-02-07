import { useEffect, useRef, useState } from "react";
import FlowNode from "./FlowNode";
import DecisionNode from "./DecisionNode";
import FlowArrow from "./FlowArrow";
import BranchArrow from "./BranchArrow";
import { Zap, TrendingUp, Users } from 'lucide-react';

const FlowchartCard = ({ title, label, type }) => {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = cardRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  
  const labelIcons = {
    "Screen Faster": Zap,
    "Hire Faster": TrendingUp,
    "Build Pipeline": Users
  };

  const LabelIcon = labelIcons[label];

  return (
    <div 
      ref={cardRef}
      className={`rounded-2xl overflow-hidden border-2 border-accent-1/50 bg-gradient-to-br from-light-secondary-bg to-light-primary/5 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 backdrop-blur-sm ${
        isVisible ? 'animate-scroll-fade-in' : 'opacity-0'
      }`}
    >

      <div className="px-5 py-4 border-b-2 border-accent-1/30 bg-gradient-to-r from-accent-1/20 via-accent-2/20 to-accent-3/20">
        <div className="flex items-center gap-2">
          {LabelIcon && <LabelIcon className="w-4 h-4 text-light-primary" />}
          <span className="inline-block text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r from-accent-1 to-accent-2 text-dark-bg shadow-md">
            {label}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-dark-bg bg-gradient-to-r from-dark-bg to-light-primary bg-clip-text">
          {title}
        </h3>
      </div>

      <div className="bg-gradient-to-br from-light-primary/5 via-accent-2/5 to-accent-3/5 px-8 py-10 relative overflow-hidden">
    
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }} />
        
        <div className="grid grid-cols-3 gap-y-6 gap-x-4 items-center text-center relative z-10">

          {/* ================= FLOW 1 ================= */}
          {type === "screening" && (
            <>
              <div className="col-span-3 flex justify-center"><FlowNode text="New Application" icon="application" /></div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center"><FlowNode text="AI Resume Screening" icon="screening" /></div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center"><FlowNode text="Send Screening Questions" icon="questions" /></div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center"><DecisionNode text="Score > 75%?" /></div>

              <BranchArrow />

              <div className="col-start-1 flex justify-center">
                <FlowNode text="Auto-schedule Interview" icon="schedule" />
              </div>
              <div />
              <div className="col-start-3 flex justify-center">
                <FlowNode text="Send Thank-you Email" icon="email" />
              </div>
            </>
          )}

  
          {/* ================= FLOW 2 ================= */}
          {type === "interview" && (
            <>
         
              <div className="col-span-3 flex justify-center">
                <FlowNode text="Candidate Accepts Interview" icon="schedule" />
              </div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center">
                <FlowNode text="AI Video Interview" icon="interview" />
              </div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center">
                <FlowNode text="AI Scores Responses" icon="score" />
              </div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center">
                <DecisionNode text="Score > 80%?" />
              </div>

              <BranchArrow />

              <div className="col-start-1 flex justify-center">
                <FlowNode text="Round 2 with Hiring Manager" icon="manager" />
              </div>
              <div />
              <div className="col-start-3 flex justify-center">
                <FlowNode text="Auto-rejection Email" icon="rejection" />
              </div>

              {/* Continue ONLY from YES */}
              <div className="col-start-1 flex justify-center">
                <FlowArrow direction="diagonal-right" />
              </div>
              <div />
              <div />

      
              <div className="col-span-3 flex justify-center">
                <DecisionNode text="Hire?" />
              </div>

              <div className="col-span-3">
                <BranchArrow />
              </div>


              <div className="col-start-1 flex justify-center">
                <FlowNode text="Send Offer + Welcome Kit" icon="offer" />
              </div>
              <div />
              <div className="col-start-3 flex justify-center">
                <FlowNode text="Personalized Rejection" icon="personalized" />
              </div>
            </>
          )}





          {/* ================= FLOW 3 ================= */}
          {type === "reengage" && (
            <>
              <div className="col-span-3 flex justify-center"><FlowNode text="Candidate Rejected (60–74%)" icon="talent" /></div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center"><FlowNode text="Added to Talent Pool" icon="talent" /></div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center"><FlowNode text="Wait 3 Months" icon="wait" /></div>
              <div className="col-span-3"><FlowArrow /></div>

              <div className="col-span-3 flex justify-center"><DecisionNode text="New Role?" /></div>

              <BranchArrow />

              <div className="col-start-1 flex justify-center">
                <FlowNode text="Send Re-engagement Email" icon="reengage" />
              </div>
              <div />
              <div className="col-start-3 flex justify-center">
                <FlowNode text="Continue Nurturing" icon="email" />
              </div>

           
              <div className="col-start-1"><FlowArrow /></div>
              <div />
              <div />

              <div className="col-start-1 flex justify-center">
                <FlowNode text="Fast-track to Interview" icon="fasttrack" />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="px-5 py-4 bg-gradient-to-r from-accent-1/10 to-accent-3/10 border-t-2 border-accent-1/30">
        <p className="text-sm text-dark-bg font-semibold flex items-start gap-2">
          <span className="text-light-primary text-lg flex-shrink-0">✓</span>
          <span>
            {type === "screening" && "Screen 250+ applications in minutes vs. 8 hours manually"}
            {type === "interview" && "Reduce time-to-hire from 42 days to just 12 days"}
            {type === "reengage" && "Build a qualified talent pipeline automatically — never start from zero"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default FlowchartCard;
