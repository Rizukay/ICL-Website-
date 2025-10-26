import { GlassCard } from '@/components/UI/GlassCard';
import { NeuroButton } from '@/components/UI/NeuroButton';

type FacultyMember = {
  name: string;
  department: string;
  education: string;
  email: string;
  title?: string;
  specialization?: string;
  experience?: string;
};

type Department = {
  name: string;
  faculty: FacultyMember[];
};

const Faculty = () => {
  const departments: Department[] = [
    {
      name: 'Department of Computer Science & AI',
      faculty: [
        {
          name: 'Dr Muhammad Iftikhar Hussain',
          department: 'Computer Science',
          education: ' PhD Software Engineering, Beijing University of Technology, China',
          email: ''
        },
        {
          name: 'Sharif Arif',
          department: 'Computer Science',
          education: 'MSc Security Technologies & Applications, University of Surrey, UK',
          email: ''
        },
        {
          name: 'Saqib Shehzad',
          department: 'Computer Science',
          education: 'MS Computer Science, LUMS',
          email: 'saqibshehzad@gmail.com',
        },
        {
          name: 'Zeeshan Haider Malik',
          department: 'Computer Science',
          education: 'MS Computer Science, RWTH Aachen University, Germany',
          email: ''
        },
        {
          name: 'M.S Khan',
          department: 'Computer Science',
          education: 'Master of Science, USA',
          email: ''
        },
        {
          name: 'Syed N.Shah',
          department: 'Computer Science',
          education: 'Master of Science in Computing (NUS)',
          email: ''
        },
        {
          name: 'Syeda Ufuq Nadeem',
          department: 'Computer Science',
          education: 'BS (Hons) Computer Science, MS Information Technology, Pakistan',
          email: ''
        },
      ]
    },
    {
      name: 'Department of Business',
      faculty: [
        {
          name: 'Omer Yusuf',
          department: 'Accounting and Finance',
          education: 'ACCA Member,MA Economics, MS Accounting and Finance, Pakistan',
          email: ''
        },
        {
          name: 'Bakhtawar Choudary',
          department: 'Business',
          education: ' Masters in International Business, Monash University Australia',
          email: ''
        },
        {
          name: 'Manzoor Hussain',
          department: 'Mathematics',
          education: 'MSc Mathematics, MPhil Mathematics, Pakistan',
          email: ''
        },
        {
          name: 'Momina Khan',
          department: 'Psychology',
          education: 'BSc Philosophy, University of London, MPhil Anthropology, Pakistan',
          email: ''
        },
        {
          name: 'Amina Khan',
          department: 'Economics & Mathematics',
          education: 'BSc Economics, University of London, MS Economics, LUMS',
          email: ''
        },
        {
          name: 'Zahra Kanwal',
          department: 'Business',
          education: ' MBA in Finance and Banking, Pakistan',
          email: ''
        },
      ]
    },
    {
      name: 'Department of Law',
      faculty: [
        {
          name: 'Dr Muhammad Hassan Idrees',
          department: 'Law',
          education: 'LLM, University of Bedfordshire, UK; PhD, Canterbury Christ Church University, UK',
          email: ''
        },
        {
          name: 'Jehanzeb Jehangiri',
          department: 'Law',
          education: 'LLM, School of Oriental and African Studies (SOAS)',
          email: ''
        },
        {
          name: 'Muhammad Hassan Qaiser',
          department: 'Law',
          education: 'BA-LLB, LUMS, Pakistan, LLM, University of Texas at Austin, USA (Fulbright Scholar)',
          email: ''
        },
        {
          name: 'Veshal Jaffry',
          department: 'Law',
          education: 'LLB, University of London, LLM. University College London, UK',
          email: ''
        },
        {
          name: 'Barrister Muhammed Khan',
          department: 'Law',
          education: 'Bar-at-law, UK',
          email: ''
        },
        {
          name: 'Anam Khan',
          department: 'Law',
          education: 'LLB, University of London,',
          email: ''
        }
      ],
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-university-light to-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-university-navy mb-8 tracking-tight">
              Experts Behind Our 
              <span className="text-university-gold block">Academic Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl text-university-gray leading-relaxed">
              At ICL, students learn from accomplished educators who bring global perspectives, industry insight, and a passion for teaching.
            </p>
          </div>
        </div>
      </section>

      {/* Faculty by Department */}
      {departments.map((dept, deptIndex) => (
        <section key={deptIndex} className={`py-20 ${deptIndex % 2 === 0 ? '' : 'bg-university-light'}`}>
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
                {dept.name}
              </h2>
              <div className="w-24 h-1 bg-university-gold mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {dept.faculty.map((member, index) => (
                <GlassCard 
                  key={index}
                  className="text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-3 pt-4">
                    <h3 className="text-xl font-bold text-university-navy">
                      {member.name}
                    </h3>
                    
                    {member.title && (
                      <p className="text-university-gold font-medium">
                        {member.title}
                      </p>
                    )}
                    
                    <p className="text-university-gray font-medium">
                      {member.department}
                    </p>

                    <div className="border-t border-university-gold/20 pt-4 space-y-2">
                      {member.specialization && (
                        <div className="text-sm">
                          <p className="font-medium text-university-navy mb-1">Specialization:</p>
                          <p className="text-university-gray">{member.specialization}</p>
                        </div>
                      )}

                      <div className="text-sm">
                        <p className="font-medium text-university-navy mb-1">Education:</p>
                        <p className="text-university-gray">{member.education}</p>
                      </div>

                      {member.experience && (
                        <div className="text-sm">
                          <p className="font-medium text-university-navy mb-1">Experience:</p>
                          <p className="text-university-gray">{member.experience}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Join Faculty CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
            Join Our Faculty
          </h2>
          <p className="text-xl text-university-gray max-w-2xl mx-auto mb-10">
            To explore current opportunities, email us at <a href="mailto:askus@icl.edu.pk" className="text-university-gold">careers@icl.edu.pk</a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Faculty;
