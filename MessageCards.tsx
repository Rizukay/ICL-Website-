import { GlassCard } from '@/components/UI/GlassCard';
import { NeuroButton } from '@/components/UI/NeuroButton';
import presidentImage from '@/assets/ceoimage.jpeg';
import vicePresidentImage from '@/assets/vice-president.jpg';
import { useState } from 'react';

export const principalMessageFull = (
  <>
    <p>
      It is with great pleasure that I welcome you to International College Lahore, a dynamic
      institution committed to fostering academic excellence, innovation, and personal growth.
      At ICL, we believe education is the cornerstone of empowerment, providing students with
      the knowledge, skills, and confidence needed to shape their futures and contribute
      positively to society.
    </p>

    <p>
      Our vision is to bridge local talent with global opportunities, creating a diverse and
      inclusive environment where students from all walks of life can thrive. As you embark on
      this journey, you join a community that values curiosity, critical thinking, and ethical
      leadership. These principles define who we are and guide every aspect of our academic
      programs and student support systems.
    </p>

    <p>
      We uphold the highest standards of academic integrity and quality assurance. Our
      curriculum is tailored to align with international benchmarks, equipping students with
      skills that are not only relevant locally but also competitive on the global stage. Through
      our collaboration with prestigious International Higher Education Institutions and awarding
      bodies we ensure that your education opens doors to limitless possibilities.
    </p>

    <p>
      Your success is at the heart of everything we do. From our dedicated faculty and
      personalized academic support to our state-of-the-art facilities, we aim to create an
      environment where learning is both engaging and transformative. You will find a supportive
      network ready to help you overcome challenges and celebrate achievements.
    </p>

    <p>
      While ICL prepares you to compete on the global stage, we are deeply rooted in fostering
      cultural awareness and social responsibility. We encourage you to embrace diversity, build
      meaningful connections, and act as change agents in your communities. Our ethos is built on
      respect, collaboration, and an unwavering commitment to making a difference.
    </p>

    <p>
      As you begin this exciting chapter, remember that education is a journey, not a destination.
      Make the most of the resources, opportunities, and experiences that await you at ICL. Push
      boundaries, challenge norms, and strive for excellence in all that you do. Together, let us
      build a future defined by success, innovation, and impact.
    </p>

    <p>
      I welcome you to the ICL family and I am very excited to be part of your academic and
      personal journey.
    </p>
  </>
);

export const principalMessageShort = (
  <>
    <p>
      It is with great pleasure that I welcome you to International College Lahore, a dynamic
      institution committed to fostering academic excellence, innovation, and personal growth.
      At ICL, we believe education is the cornerstone of empowerment, providing students with the
      knowledge, skills, and confidence needed to shape their futures and contribute positively
      to society.
    </p>
  </>
);

export const vicePrincipalMessageFull = (
  <>
    <p>
      At International College Lahore (ICL), we take immense pleasure in offering world-class
      degrees, diplomas, and certifications from globally recognized universities and awarding
      bodies ensuring that your academic journey is enriched with the highest standards of
      learning and professional growth.
    </p>

    <p>
      At ICL, learning extends beyond the classroom. We emphasize academic excellence through
      a dynamic and student-centric administrative structure, ensuring that every student is
      supported throughout their entire student life cycle from the moment they join us until
      they graduate and transition into their careers or further studies. Our highly qualified
      faculty, with extensive academic and industry experience, bring innovation, research, and
      cutting-edge teaching methodologies into the classroom, ensuring a stimulating and
      intellectually rewarding academic experience.
    </p>

    <p>
      Education at ICL is holistic, fostering both intellectual and personal development. We
      provide an array of skill-development initiatives, preparing students to meet the demands
      of an evolving digital economy. With a strong focus on critical thinking, problem-solving,
      leadership, and adaptability, we nurture individuals who are ready for the digital,
      globalized, and highly competitive world that awaits them.
    </p>

    <p>
      Beyond academics, we believe in the power of extracurricular activities to shape
      well-rounded individuals. Students at ICL have access to sports programs, debating
      societies, moot courts, career and college counselling, student-led clubs, and professional
      societies—all designed to provide exposure, networking opportunities, and a platform for
      showcasing talent. Our career support services ensure that students receive guidance for
      higher studies, job placements, and entrepreneurial aspirations, enabling them to thrive
      in their chosen fields.
    </p>

    <p>
      Your time at ICL is more than just an education, it is an experience that will shape your
      future and leave lasting memories. The friendships you form, the knowledge you gain, and
      the challenges you overcome will define you for years to come. We are confident that the
      opportunities you explore and the experiences you have at ICL will not only transform your
      career but will remain with you for a lifetime.
    </p>

    <p>
      Welcome to an institution that believes in excellence, innovation, and transformation. I
      wish you a fulfilling and successful journey ahead at International College Lahore.
    </p>
  </>
);

export const vicePrincipalMessageShort = (
  <>
    <p>
      At International College Lahore (ICL), we take immense pleasure in offering world-class
      degrees, diplomas, and certifications from globally recognized universities and awarding
      bodies ensuring that your academic journey is enriched with the highest standards of
      learning and professional growth. Our commitment is to provide an unparalleled educational
      experience, equipping you with the knowledge and skills needed to excel in an increasingly
      competitive and globalized world.
    </p>
  </>
);


export const MessageCards = () => {
  const [showFullPrincipal, setShowFullPrincipal] = useState(false);
  const [showFullVicePrincipal, setShowFullVicePrincipal] = useState(false);

  const messages = [
    {
      id: 1,
      title: "President & CEO's Message",
      name: "Shazad Tahir",
      
      image: presidentImage,
      message: showFullPrincipal ? principalMessageFull : principalMessageShort,
      showReadMore: !showFullPrincipal,
      onReadMore: () => setShowFullPrincipal(true)
    },
    {
      id: 2,
      title: "Vice President & Head Of Institution's Message",
      name: "Rahid Kahloon",
      
      image: vicePresidentImage,
      message: showFullVicePrincipal ? vicePrincipalMessageFull : vicePrincipalMessageShort,
      showReadMore: !showFullVicePrincipal,
      onReadMore: () => setShowFullVicePrincipal(true)
    }
  ];

  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
        {messages.map((message) => (
          <GlassCard key={message.id} className="animate-fade-in overflow-hidden">
            <div className="relative h-64 flex flex-col items-center justify-center">
              <div className="relative mb-6">
                <img
                  src={message.image}
                  alt={message.name}
                  className="w-32 h-32 rounded-full object-cover object-center border-4 border-university-gold shadow-lg"
                  style={{ objectPosition: 'center top' }}
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-university-gold/20 to-transparent" />
              </div>
              <div className="text-center px-4">
                <h3 className="text-xl font-bold mb-1 text-university-navy">
                  {message.title}
                </h3>
                <h4 className="text-lg font-semibold text-university-gold">
                  {message.name}
                </h4>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-university-navy leading-relaxed mb-4 whitespace-pre-line text-base">
                {message.message}
              </p>
              
              {message.showReadMore && (
                <NeuroButton size="sm" onClick={message.onReadMore} className="w-full">
                  Read More
                </NeuroButton>
              )}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};