import { 
  FileText, 
  Brain, 
  Mail, 
  Calendar, 
  Video, 
  Award, 
  Users, 
  ThumbsUp,
  Gift,
  Heart,
  UserPlus,
  Clock,
  Sparkles,
  Send
} from 'lucide-react';

const FlowNode = ({ text, icon }) => {
  const iconMap = {
    application: FileText,
    screening: Brain,
    questions: Mail,
    schedule: Calendar,
    email: Mail,
    interview: Video,
    score: Award,
    manager: Users,
    rejection: ThumbsUp,
    offer: Gift,
    personalized: Heart,
    talent: UserPlus,
    wait: Clock,
    reengage: Sparkles,
    fasttrack: Send,
  };

  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <div className="group relative px-3 py-2.5 w-[180px] text-center rounded-xl bg-gradient-to-br from-accent-2 via-accent-1 to-accent-2 text-dark-bg text-[11px] font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-scale-in border border-white/20 backdrop-blur-sm">
      <div className="absolute inset-0 rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
      </div>
      
      <div className="relative flex items-center justify-center gap-1.5">
        {IconComponent && (
          <IconComponent className="w-3 h-3 flex-shrink-0 group-hover:rotate-12 transition-transform duration-300" />
        )}
        <span className="leading-snug">{text}</span>
      </div>
      
      <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-1 to-accent-3 rounded-xl opacity-0 group-hover:opacity-30 blur-sm transition-opacity duration-300 -z-10" />
    </div>
  );
};

export default FlowNode;
