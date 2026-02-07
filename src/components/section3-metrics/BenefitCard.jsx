// eslint-disable-next-line no-unused-vars
const BenefitCard = ({ title, description, borderColor, icon: Icon, gradient }) => {
  return (
    <div
      className={`group rounded-2xl p-6 bg-white border-2 ${borderColor}
      shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2
      relative overflow-hidden backdrop-blur-sm`}
    >
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${gradient}`} />
      
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>

      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center mb-4
          shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
          <Icon className="w-6 h-6 text-white" />
        </div>

        <h4 className="text-lg font-bold text-dark-bg mb-3 group-hover:text-light-primary transition-colors duration-300">
          {title}
        </h4>

        <p className="text-sm text-dark-secondary leading-relaxed group-hover:text-dark-bg transition-colors duration-300">
          {description}
        </p>
      </div>

      <div className={`absolute top-0 right-0 w-20 h-20 ${gradient} opacity-10 rounded-bl-full
        group-hover:scale-150 transition-transform duration-500`} />
    </div>
  );
};

export default BenefitCard;
