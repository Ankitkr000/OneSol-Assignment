const Button = ({ children, variant = "primary", onClick, type = "button" }) => {
  const baseStyles =
    "px-8 py-3 rounded-xl font-semibold transition-all duration-300 focus:outline-none";

  const variants = {
    primary:
      `
      bg-light-primary text-white
      shadow-md
      hover:shadow-lg
      hover:-translate-y-[1px]
      cursor-pointer
      `,
    outline:
      `
      border border-light-primary
      text-light-primary
      hover:bg-accent-1
      hover:border-accent-1
      cursor-pointer
      `,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;
