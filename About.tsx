import { GlassCard } from '@/components/UI/GlassCard';
import { NeuroButton } from '@/components/UI/NeuroButton';
import { Target, Lightbulb, Trophy, Users } from 'phosphor-react';
import logofullwhite from '@/assets/logo-full-white.svg';

import uealogo from '@/assets/UEA_2016_Logo - Copy.png';
import nccEducationLogo from '@/assets/NCCEdu_Logo_2020_RGB_Dark-Blue_Horizontal-01.avif';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'Committed to maintain the highest standards in education and research',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Foster creativity and cutting-edge approaches to learning',
    },
    {
      icon: Trophy,
      title: 'Integrity',
      description: 'Upholding ethical standards and moral values in all our endeavours',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building strong relationships and collaborative learning environments',
    },
  ];

  const milestones = [
    { year: '2024', event: 'College Established' },
    { year: '2024', event: 'Pearson Approved Centre' },
    { year: '2025', event: 'NCC Education Accredited Partner' },
    { year: '2025', event: 'Strategic Partnership with University of East Anglia' },
    { year: '2025', event: 'HEC Approval' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-university-light to-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-university-navy mb-8 tracking-tight">
              About Our
              <span className="text-university-gold block">Institution</span>
            </h1>
            <p className="text-xl md:text-2xl text-university-gray leading-relaxed">
              International College Lahore stands at the forefront of Transnational Higher Education in Pakistan. A world-class institution where British Degrees, innovative teaching, and a state-of-the-art campus come together to create future-ready graduates.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <GlassCard className="animate-fade-in">
              <h2 className="text-3xl font-bold text-university-navy mb-6">Our Mission</h2>
              <p className="text-university-gray text-lg leading-relaxed mb-6">
                At International College Lahore (ICL), our mission is to provide a world-class education through globally recognized degrees, ensuring that students receive the highest standards of learning and professional growth. We are dedicated to fostering academic excellence, intellectual curiosity, and skill development, empowering students to excel in an increasingly competitive and globalized world.
              </p>
              <p className="text-university-gray leading-relaxed mb-6">
                We believe in a student-centric approach, ensuring that every learner is supported throughout their entire academic journey, from enrolment to graduation and beyond. With a faculty comprising highly qualified academics and industry professionals, we integrate innovative teaching methodologies, research, and real-world applications into our curriculum, delivering a transformative and intellectually enriching learning experience.
              </p>
              <p className="text-university-gray leading-relaxed mb-6">
                Beyond academics, we are committed to holistic education, fostering critical thinking, problem-solving, leadership, and adaptability, equipping students with the skills to navigate a rapidly evolving digital economy. Through extracurricular activities, career counselling, professional societies, and industry networking, we ensure that students develop into well-rounded individuals ready to lead in their chosen fields.
              </p>
              <p className="text-university-gray leading-relaxed">
                At ICL, we cultivate a culture of excellence, innovation, and transformation, ensuring that students leave not just with an education but with an experience that shapes their future, builds lifelong connections, and empowers them to make a meaningful impact on the world.
              </p>
            </GlassCard>

            <GlassCard className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl font-bold text-university-navy mb-6">Our Vision</h2>
              <p className="text-university-gray text-lg leading-relaxed mb-6">
                At International College Lahore (ICL), we envision a world where local talent seamlessly connects with global opportunities. We are committed to creating a diverse, inclusive, and intellectually stimulating environment, where students from all backgrounds can thrive, innovate, and lead with integrity.
              </p>
              <p className="text-university-gray leading-relaxed mb-6">
                Our foundation is built on academic excellence, curiosity, and ethical leadership, ensuring that every student is empowered with the knowledge, skills, and global perspective needed to succeed in an ever-evolving world. We strive to bridge the gap between local aspirations and international achievements, equipping students with a globally competitive education that meets the highest standards of quality assurance and academic integrity.
              </p>
              <p className="text-university-gray leading-relaxed mb-6">
                Through strategic collaborations with prestigious international universities and awarding bodies, we provide a world-class learning experience that is locally relevant and globally recognized. Our curriculum is designed to challenge minds, inspire innovation, and prepare students for dynamic career pathways across the world.
              </p>
              <p className="text-university-gray leading-relaxed mb-6">
                At ICL, student’s success is our highest priority. With dedicated faculty, personalized academic support, and state-of-the-art facilities, we cultivate an engaging and transformative learning environment. Beyond academics, we nurture cultural awareness, social responsibility, and a spirit of collaboration, encouraging students to become global citizens and changemakers.
              </p>
              <p className="text-university-gray leading-relaxed">
                We are more than an institution, we are a community that empowers you to dream, explore, and lead. At ICL, the possibilities are limitless, and the future is yours to shape.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Core Values / Partners */}
      <section className="py-20 bg-university-white">
        <div className="container mx-auto px-6">
          <div className="text-center text-black mt-24">
            <h2 className="text-4xl md:text-5xl font-bold mb-16">Our Partners</h2>

            <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-14 lg:gap-20">
         {/* Pearson BTEC */}
<div className="animate-fade-in flex justify-center items-center">
  <a
    id="logo"
    href="https://www.pearson.com/en.html"
    aria-label="Pearson Logo"
    className="inline-block"
  >
    <picture>
      <source media="(max-width: 414px)" srcSet={logofullwhite} />
      <img
        src={logofullwhite}
        alt="Pearson"
        className="h-10 sm:h-14 md:h-16 lg:h-20 object-contain mx-auto"
      />
    </picture>
  </a>
</div>




              {/* UCAS Logo */}
             

              {/* UEA Logo */}
              <div
                className="animate-fade-in flex justify-center items-center"
                style={{ animationDelay: '0.2s' }}
              >
                <a
                  href="https://www.uea.ac.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-all duration-300"
                >
                  <img
                    src={uealogo}
                    alt="UEA Logo"
                    className="h-10 sm:h-14 md:h-16 lg:h-20 object-contain mx-auto"
                  />
                </a>
              </div>

              {/* NCC Education Logo */}
              <div
                className="animate-fade-in flex justify-center items-center"
                style={{ animationDelay: '0.3s' }}
              >
                <img
                  src={nccEducationLogo}
                  alt="NCC Education"
                  className="h-10 sm:h-14 md:h-16 lg:h-20 object-contain mx-auto transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">From Vision to Reality: The ICL Journey</h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
              
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-university-gold hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } animate-fade-in`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <GlassCard className={`${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="text-2xl font-bold text-university-gold mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-bold text-university-navy mb-2">
                        {milestone.event}
                      </h3>
                    </GlassCard>
                  </div>
                  <div className="hidden md:block w-4 h-4 bg-university-gold rounded-full border-4 border-white shadow-lg z-10" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-university-navy">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Be Part of Our Legacy</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
            Join our community of learners, researchers, and future leaders.
            Your journey toward excellence begins here.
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
          
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
