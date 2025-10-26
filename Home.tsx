import { CampusSlideshow } from '@/components/Home/CampusSlideshow';
import { MessageCards } from '@/components/Home/MessageCards';
import { AnimatedLogoSection } from '@/components/Home/AnimatedLogoSection';
import { GlassCard } from '@/components/UI/GlassCard';
import { NeuroButton } from '@/components/UI/NeuroButton';

const Home = () => {

  const features = [
    {
      title: 'World-Class Education',
      description: 'Globally Accredited UK programmes designed to meet International Standards',
      icon: '🎓'
    },
    {
      title: 'Modern Facilities',
      description: 'Where architecture meets ambition, a smart and sustainable campus built to redefine the learning experience in Pakistan',
      icon: '🏢'
    },
    {
      title: 'Experienced Faculty',
      description: 'At ICL, students learn from accomplished educators who bring global perspectives, industry insight, and a passion for teaching',
      icon: '👥'
    },
    {
      title: 'Career Support',
      description: 'ICL’s dedicated Career Support Centre helps students bridge the gap between education and employment through personalised guidance and employer networking',
      icon: '💼'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Animated Logo and Campus Photo */}
      <AnimatedLogoSection />
      
      {/* Campus Slideshow Section */}
      <section className="py-20 bg-university-light">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
              Our Campus
            </h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
              Spanning over 3 acres, our purpose-built campus stands as a symbol of academic excellence, equipped with world-class learning spaces and facilities that meet International Higher Education standards.
            </p>
          </div>
          <CampusSlideshow />
        </div>
      </section>


      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
              Why Choose ICL?
            </h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
             <p className='font-bold'
             >Global Prestige, Local Access</p>

ICL brings globally accredited programmes to Lahore through strategic partnerships with World Class UK Universities, combining British academic excellence with Pakistan’s brightest talent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <GlassCard 
                key={index} 
                className="text-center group hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4 group-hover:animate-float">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-university-navy mb-3">
                  {feature.title}
                </h3>
                <p className="text-university-gray leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Message Cards Section */}
      <section className="py-20 bg-university-light">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
              Leadership 
            </h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
              Guided by experience and driven by excellence. Meet our senior leadership, leading Pakistan's TNE revolution.
            </p>
          </div>
          
          <MessageCards />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-university-navy to-university-gray">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
            The future starts here — and it begins with you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NeuroButton 
              size="lg" 
              href="https://form.jotform.com/ICLCollege/OnlineApplicationForm"
              target="_blank"
              className="bg-university-gold hover:bg-university-gold/90"
            >
              Apply Online
            </NeuroButton>
                   </div>        </div>      </section>    </div>  );};export default Home;