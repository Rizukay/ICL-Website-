import { GlassCard } from '@/components/UI/GlassCard';
import { NeuroButton } from '@/components/UI/NeuroButton';
import { Clock, Users, GraduationCap, BookOpen } from 'phosphor-react';



const Programmes = () => {
  const programmes = [
    {
      category: "University of East Anglia Programmes",
      programs: [
        {
          title: "BSc Computing Science",
          duration: "3 Years",
          department: "Computer Science",
          features: [
            "World-Class British Curriculum: Delivered in collaboration with the University of East Anglia (UEA).",
            "Purpose-Built Campus: Learn in fully equipped computing labs, smart classrooms, and collaborative digital spaces.",
            "Experienced Faculty: Taught by foreign-qualified lecturers and UK-trained academics with real-world industry experience.",
            "Practical Learning Approach: Gain hands-on skills through coding, AI, and data analytics projects.",
            "Global Employability: Graduate with a UK degree recognised by the Higher Education Commission (HEC) Pakistan.",
          ],
          eligibility: "A level or Equivalent Qualification",
          career:
            "Data Scientist, Data Analyst, Cloud AI Specialist, Cyber Security Analyst, FINTEC Developer, Cognitive Systems Developer, AI Researcher",
        },
        {
          title: "BSc Computer Science (Top-Up)",
          duration: "1 Year",
          department: "Computer Science",
          features: [
            "Awarded by the University of East Anglia (UEA) and designed exclusively for graduates of the Pearson BTEC Level 5 Higher National Diploma (HND) in Computing. This top-up degree provides a direct pathway to earn a globally recognised UK bachelor’s qualification right here in Lahore.",
            "Students join the final year of UEA’s BSc (Hons) Computing Science, gaining advanced knowledge in software engineering, artificial intelligence, data analytics, and systems design.",
            "The programme emphasises practical application, research, and innovation — enabling learners to bridge academic theory with real-world industry challenges.",
          ],
          eligibility: "HND with MERIT or equivalent qualification",
          career:
            "Data Scientist, Data Analyst, Cloud AI Specialist, Cyber Security Analyst, FINTEC Developer, Cognitive Systems Developer, AI Researcher",
        },
        {
          title: "LLB Bachelor of Laws",
          duration: "3 Years",
          department: "Law",
          features: [
            "Study a world-class UK Law degree in Pakistan through our collaboration with the University of East Anglia (UEA).",
            "Teaching blends strong theoretical foundations with practical insight through moot courts, legal research, and real-world case studies.",
            "ICL’s Law School nurtures analytical thinking, advocacy, and professional ethics — preparing graduates to excel in legal practice, public service, or further international study.",
          ],
          eligibility: "A level or Equivalent Qualification",
          career: "Lawyer, Legal Consultant, Judiciary",
        },
      ],
    },
    {
      category: "Pearson BTEC Higher Nationals",
      programs: [
        {
          title: "HND Business",
          duration: "2 Years",
          department: "Business",
          description: `Level 5 Higher National Diploma
Level 4 Higher National Certificate`,
          features: `The HND in Business offers a UK-accredited qualification awarded by Pearson (UK) designed for aspiring entrepreneurs, managers, and future business leaders. The programme blends academic theory with real-world business practice, empowering students to develop critical thinking, leadership, and analytical skills essential for today’s competitive global economy.

Key Highlights:

• Equivalent to the first two years of a UK Bachelor’s Degree  
• Provides direct progression routes to final-year Top-Up programmes at many UK universities  
• Focused modules in Marketing, Management, Finance, Entrepreneurship, and Business Strategy  
• Case study and assignment-based learning that mirrors real-world challenges`,
          eligibility:
            "A levels, FA, FSc, IBDP, American Highschool Diploma, Pearson BTEC Level 3, LRN Level 3 Foundation",
          career:
            "Business Development Executive, Marketing Manager, Finance Officer, Human Resource Specialist, Project Manager, Entrepreneur",
        },
      ],
    },
    {
      category: "NCC Education Programmes",
      programs: [
        {
          title: "Level 3 International Foundation Diploma",
          duration: "12-14 months",
          department: "Arts & Sciences",
          description:
            "The Level 3 International Foundation Diploma for Higher Education Studies (L3IFDHES) is a pre-university qualification that equips students with essential skills in English, mathematics, research, and study techniques. This programme prepares students for direct entry into the first year of an undergraduate degree at internationally recognised universities, covering various disciplines from law and finance to engineering and art.",
          features: [
            "Academic Progression: Students that complete the NCC Education Level 3 International Foundation Diploma can apply to Year 1 of a university degree programme at over 100 universities, branch campuses, business schools and professional bodies in 20+ countries.",
          ],
          eligibility: "O level, Matriculation (SSC) and Intermediate (HSSC)",
          career: "Pathway to University Degree",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-university-light to-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-university-navy mb-8 tracking-tight">
              Academic
              <span className="text-university-gold block">Programmes</span>
            </h1>
            <p className="text-xl md:text-2xl text-university-gray leading-relaxed">
              Explore our comprehensive range of Foundation and Undergraduate
              programmes especially designed for you.
            </p>
          </div>
        </div>
      </section>

      {/* Programs by Category */}
      {programmes.map((category, categoryIndex) => (
        <section
          key={categoryIndex}
          className={`py-20 ${
            categoryIndex % 2 === 0 ? "" : "bg-university-light"
          }`}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
                {category.category}
              </h2>
              <div className="w-24 h-1 bg-university-gold mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {category.programs.map((program, index) => (
                <GlassCard
                  key={index}
                  className="group hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-6">
                    {/* Program Header */}
                    <div className="border-b border-university-gold/20 pb-4">
                      <h3 className="text-2xl font-bold text-university-navy mb-2">
                        {program.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center space-x-2 text-university-gold">
                          <Clock size={16} />
                          <span>{program.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-university-gray">
                          <BookOpen size={16} />
                          <span>{program.department}</span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    {program.description && (
                      <p className="text-university-gray leading-relaxed whitespace-pre-line">
                        {program.description}
                      </p>
                    )}

                    {/* Features (Array or String) */}
                    {Array.isArray(program.features) ? (
                      <div>
                        <h4 className="font-semibold text-university-navy mb-3">
                          Key Features:
                        </h4>
                        <ul className="space-y-2">
                          {program.features.map((feature, featureIndex) => (
                            <li
                              key={featureIndex}
                              className="flex items-start space-x-2"
                            >
                              <div className="w-2 h-2 bg-university-gold rounded-full mt-2 flex-shrink-0" />
                              <span className="text-university-gray text-sm">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="text-university-gray leading-relaxed whitespace-pre-line">
                        {program.features}
                      </p>
                    )}

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                      <div>
                        <h5 className="font-semibold text-university-navy mb-2">
                          Eligibility:
                        </h5>
                        <p className="text-sm text-university-gray">
                          {program.eligibility}
                        </p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-university-navy mb-2">
                          Career Path:
                        </h5>
                        <p className="text-sm text-university-gray">
                          {program.career}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Why Choose Us */}
      <section className="py-20 bg-university-navy">
        <div className="container mx-auto px-6">
          <div className="text-center text-white mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose Our Programmes?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {[
              {
                icon: GraduationCap,
                title: "Expert Faculty",
                description:
                  "Learn from industry leaders and renowned academics",
              },
              {
                icon: BookOpen,
                title: "Modern Curriculum",
                description:
                  "Updated syllabus aligned with current industry practices",
              },
              {
                icon: Users,
                title: "Small Class Sizes",
                description:
                  "Personalized attention with optimal student-faculty ratio",
              },
            ].map((feature, index) => (
              <GlassCard
                key={index}
                className="text-center text-white animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon
                  size={48}
                  className="mx-auto mb-4 text-university-gold"
                />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Admission CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-university-gray max-w-2xl mx-auto mb-10">
            Take the first step towards an exciting career in your chosen field.
            Apply now to join our next intake.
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

export default Programmes;
