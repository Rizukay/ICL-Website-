import { GlassCard } from '@/components/UI/GlassCard';
import { NeuroButton } from '@/components/UI/NeuroButton';
import { Buildings, Flask, BookOpen, Users, Car, WifiHigh } from 'phosphor-react';

// Import all campus images (correct filenames, no hyphens)
import campus1 from '@/assets/campus1.jpeg';
import campus2 from '@/assets/campus2.jpeg';
import campus3 from '@/assets/campus3.jpeg';
import campus4 from '@/assets/campus4.jpeg';
import campus5 from '@/assets/campus5.jpeg';
import campus6 from '@/assets/campus6.jpeg';
import campus7 from '@/assets/campus7.jpeg';
import campus8 from '@/assets/campus8.jpeg';
import campus9 from '@/assets/campus9.jpeg';
import campus10 from '@/assets/campus10.jpeg';
import campus11 from '@/assets/campus11.jpeg';
import campus12 from '@/assets/campus12.jpeg';
import campus13 from '@/assets/campus13.jpeg';
import campus14 from '@/assets/campus14.jpeg';
import campus15 from '@/assets/campus15.jpeg';
import campus16 from '@/assets/campus16.jpeg';
import campusimg from '@/assets/campusimg.jpeg';
import campusimg2 from '@/assets/campusimg2.jpeg';
import campusimg3 from '@/assets/campusimg3.jpeg';
import campusimg4 from '@/assets/campusimg4.jpeg';
import campusimg5 from '@/assets/campusimg5.jpeg';
import campusimg6 from '@/assets/campusimg6.jpeg';
import campusimg7 from '@/assets/campusimg7.jpeg';
import campusimg8 from '@/assets/campusimg8.jpeg';
import campusimg9 from '@/assets/campusimg9.jpeg';
import campusimg10 from '@/assets/campusimg10.jpeg';
import campusimg11 from '@/assets/campusimg11.jpeg';
import campusimg12 from '@/assets/campusimg12.jpeg';



const Campus = () => {
  const facilities = [
    {
      icon: Buildings,
      title: 'Modern Architecture',
      description: 'Contemporary buildings designed for optimal learning environments',
      features: ['Climate-controlled classrooms', 'Natural lighting systems', 'Accessibility features', 'Energy-efficient design']
    },
  
    {
      icon: BookOpen,
      title: 'Spacious Library',
      description: 'Extensive collection of academic resources and study spaces',
      features: ['Digital archives', 'Quiet study zones', 'Group study rooms', '24/7 online access']
    },
    {
      icon: Users,
      title: 'Student Centers',
      description: 'Vibrant spaces for recreation and social activities',
      features: ['Cafeteria', 'Recreation areas', 'Student lounge', 'Event spaces']
    },
   
    {
      icon: WifiHigh,
      title: 'Technology Infrastructure',
      description: 'High-speed internet and modern IT facilities throughout campus',
      features: ['Campus-wide WiFi', 'Computer labs', 'AV equipment', 'Tech support']
    }
  ];

  // Add all images to the virtual tour spots
  const virtualTourSpots = [
   
    {
      
      image: campus2,
      
    },
    {
      
      image: campus3,
      
    },
    {
      
      image: campus4,
      
    },
    {
      
      image: campus5,
      
    },
    {
      
      image: campus6,
      
    },
    {
      
      image: campus7,
      
    },
    {
      
      image: campus8,
      
    },
    {
      
      image: campus9,

    },
    {
      
      image: campus10,
      
    },
    {
      
      image: campus11,
      
    },
    {
      
      image: campus12,
      
    },
    {
      
      image: campus13,
      
    },
    {
      
      image: campus14,
      
    },
    {
      
      image: campus15,
      
    },
    {
      
      image: campus16,
      
    },
    {
      
      image: campusimg,
      
    },
    {
      
      image: campusimg2,
      
    },
    {
      
      image: campusimg3,
      
    },
    {
      
      image: campusimg4,
      
    },
    {
      
      image: campusimg5,
      
    },
    {
      
      image: campusimg6,
      
    },
    {
      
      image: campusimg7,
      
    },
    {
      
      image: campusimg8,
      
    },
    {
      
      image: campusimg9,
      
    },
    {
      
      image: campusimg10,
      
    },
    {
      
      image: campusimg11,
      
    },
    {
      
      image: campusimg12,
      
    }
  ];

  const campusStats = [
    { number: '3+', label: 'Acres of Land' },
    { number: '4+', label: 'Academic and Administrative Blocks' },
    { number: '40+', label: 'Classrooms' },
    { number: '4000+', label: 'Student Capacity' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-university-light to-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-university-navy mb-8 tracking-tight">
              Campus
              <span className="text-university-gold block">Experience</span>
            </h1>
            <p className="text-xl md:text-2xl text-university-gray leading-relaxed mb-10">
              Discover our purpose built campus designed to inspire learning, 
              foster innovation, and create lifelong memories.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NeuroButton size="lg" href="#virtual-tour">
                Virtual Tour
              </NeuroButton>
              <NeuroButton variant="secondary" size="lg" href="#facilities">
                Explore Facilities
              </NeuroButton>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Stats */}
      <section className="py-16 bg-university-navy">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {campusStats.map((stat, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl md:text-5xl font-bold text-university-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour */}
      <section id="virtual-tour" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
              Virtual Campus Tour
            </h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
              Take a virtual walk through our beautiful campus and explore our world-class facilities
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {virtualTourSpots.map((spot, index) => (
              <GlassCard 
                key={index}
                className="group hover:scale-105 transition-all duration-300 animate-fade-in overflow-hidden p-0"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={spot.image}
                    
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold mb-2"></h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-university-gray leading-relaxed">
                    
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Facilities */}
      <section id="facilities" className="py-20 bg-university-light">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
              Campus Facilities
            </h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
              Everything you need for a comprehensive educational experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <GlassCard 
                key={index}
                className="group hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <facility.icon 
                  size={64} 
                  weight="light" 
                  className="mx-auto mb-4 text-university-gold group-hover:animate-float" 
                />
                
                <h3 className="text-xl font-bold text-university-navy mb-3 text-center">
                  {facility.title}
                </h3>
                
                <p className="text-university-gray text-center mb-6 leading-relaxed">
                  {facility.description}
                </p>
                
                <div className="space-y-2">
                  {facility.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-university-gold rounded-full flex-shrink-0" />
                      <span className="text-sm text-university-gray">{feature}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Life */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-university-navy">
                Vibrant Campus Life
              </h2>
              <p className="text-xl text-university-gray leading-relaxed">
                Our campus is more than just buildings and classrooms—it's a thriving 
                community where students from diverse backgrounds come together to learn, 
                grow, and create lasting friendships.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-university-gold rounded-full flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-university-navy mb-1">Student Organizations</h4>
                    <p className="text-university-gray">Over 20 active student clubs and societies</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-university-gold rounded-full flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-university-navy mb-1">Sports & Recreation</h4>
                    <p className="text-university-gray">Modern indoor and outdoor sports facilities</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-university-gold rounded-full flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-university-navy mb-1">Cultural Events</h4>
                    <p className="text-university-gray">Regular festivals, competitions, and performances</p>
                  </div>
                </div>
              </div>
              
             
            </div>
            
            <div className="relative">
              <GlassCard className="p-0 overflow-hidden">
                <img
                  src={campus13}
                  alt="Campus Life"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-university-navy/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Join Our Community</h3>
                  <p className="text-white/90"></p>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Campus CTA */}
      <section className="py-20 bg-university-navy">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Visit ICL
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
            Experience ICL in person and explore our purpose-built, state-of-the-art campus spread over 3+ acres, featuring modern classrooms, digital labs, a dedicated moot court, vibrant student spaces, and lush open areas designed to inspire learning and innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NeuroButton 
              size="lg" 
              className="bg-university-gold hover:bg-university-gold/90 text-university-navy"
            >
              Schedule a Tour
            </NeuroButton>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Campus;