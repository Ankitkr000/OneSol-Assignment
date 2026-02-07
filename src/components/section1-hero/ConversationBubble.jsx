import { MessageCircle } from 'lucide-react';

const ConversationBubble = ({
  name,
  role,
  quote,
  image,
  rotate = "rotate-0",
  z = "z-10",
}) => {
  return (
    <div
      className={`
        hidden lg:block
        max-w-sm rounded-2xl p-5
        bg-light-secondary-bg/90 backdrop-blur-md
        border-2 border-accent-1/40
        shadow-[0_20px_60px_rgba(59,130,246,0.2)]
        transform-gpu ${rotate} ${z}
        transition-all duration-500 ease-out
        hover:rotate-0 hover:shadow-[0_30px_80px_rgba(59,130,246,0.3)]
        hover:scale-105 hover:border-light-primary/60
        group
        relative overflow-hidden
      
      `}
    >
      <div className="absolute inset-0 bg-linear-to-br from-accent-1/5 to-accent-3/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute -top-2 -right-2 w-16 h-16 bg-linear-to-br from-accent-1/20 to-accent-2/20 rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-light-primary to-accent-2 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
            <img
              src={image}
              alt={name}
              className="relative w-11 h-11 rounded-full object-cover border-2 border-accent-2/50 group-hover:border-light-primary transition-all duration-500 group-hover:scale-110"
            />
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-dark-bg group-hover:text-light-primary transition-colors duration-300">
              {name}
            </div>
            <div className="text-xs text-dark-secondary">
              {role}
            </div>
          </div>
          <MessageCircle className="w-5 h-5 text-accent-1 group-hover:text-light-primary group-hover:scale-110 transition-all duration-300" />
        </div>

        <div className="mt-4 relative">
          <div className="absolute -left-2 top-0 text-4xl text-accent-1/20 font-serif leading-none">"</div>
          <p className="text-sm text-dark-secondary leading-relaxed pl-4 group-hover:text-dark-bg transition-colors duration-300">
            {quote}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConversationBubble;
