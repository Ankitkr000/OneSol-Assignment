const logos = [
  "/logos/instahyre.svg",
  "/logos/Iimjobs.svg",
  "/logos/linkedin.svg",
  "/logos/naukri.svg",
  "/logos/monster.svg",
  "/logos/glassdoor.svg",
  "/logos/indeed.svg",
  "/logos/cutshort.svg",
  "/logos/angellist.svg",
  "/logos/wellfound.svg",
];

const LogoMarquee = () => {
  return (
    <div className="relative w-full overflow-hidden py-8">
      
      <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-linear-to-r from-white via-white/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-linear-to-l from-white via-white/80 to-transparent z-10" />

      <div className="relative">
        <div className="absolute top-0 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-light-primary/30 to-transparent" />
        
        <div className="flex w-max animate-marquee gap-20 px-8 py-4">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="group flex items-center justify-center min-w-40 relative"
            >
              <div className="absolute inset-0 bg-linear-to-r from-accent-1/0 via-accent-1/20 to-accent-1/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-xl" />
              
              <div className="relative px-6 py-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-gray-100 shadow-sm group-hover:shadow-lg group-hover:border-light-primary/30 transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                <img
                  src={logo}
                  alt="Hiring Platform"
                  className="h-12 w-auto grayscale opacity-60 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                />
              </div>
              
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-light-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:animate-pulse" />
            </div>
          ))}
        </div>
        
        <div className="absolute bottom-0 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-accent-2/30 to-transparent" />
      </div>
    </div>
  );
};

export default LogoMarquee;
