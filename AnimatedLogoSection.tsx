import campus11 from '@/assets/campus11.jpeg';
import islLogo from '@/assets/isllogo1.png';

export const AnimatedLogoSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with campus11.jpeg */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${campus11})`,
          }}
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-university-navy/70 via-university-gray/60 to-university-navy/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="flex flex-col items-center justify-center gap-4"> {/* reduced gap from 8 → 4 */}
          
          {/* ISL Logo Above Heading */}
          <img
            src={islLogo}
            alt="International College Lahore Logo"
            className="w-36 md:w-48 lg:w-56 mb-2 drop-shadow-xl transition-transform duration-500 hover:scale-105"
          />

          {/* Text Content */}
          <div className="max-w-3xl mt-0"> {/* removed extra spacing */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              Redefining Excellence
            </h1>

            <p className="text-lg md:text-2xl text-white/90 mb-6 leading-relaxed">
              At International College Lahore every programme is more than a degree.
              It’s a pathway to global recognition, professional success, and lifelong
              achievement.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://form.jotform.com/ICLCollege/OnlineApplicationForm"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-university-gold text-university-navy font-bold rounded-lg hover:bg-university-gold/90 transition-all duration-300 transform hover:scale-105 text-center"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
