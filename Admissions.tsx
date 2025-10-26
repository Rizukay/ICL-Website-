import { GlassCard } from '@/components/UI/GlassCard';
import { NeuroButton } from '@/components/UI/NeuroButton';
import { CalendarBlank, FileText, CreditCard, CheckCircle, Users, WhatsappLogo, Envelope } from 'phosphor-react';

const Admissions = () => {

  const applicationSteps = [
    {
      step: 1,
      title: 'Online Application',
      description: 'Begin your journey at International College Lahore by completing our online application form. The process is simple, secure, and designed to guide you step-by-step.',
      icon: FileText
    },
    {
      step: 2,
      title: 'Document Submission',
      description: 'Applicants are required to submit all supporting documents, including academic transcripts, certificates, CNIC or passport copy, and recent photographs, along with the completed application form. Only complete applications will be processed for interview scheduling.',
      icon: CheckCircle
    },
    {
      step: 3,
      title: 'Interview',
      description: 'All applicants are required to appear for an admission interview as part of the selection process. The interview helps assess academic preparedness, communication skills, and programme suitability.',
      icon: Users
    },
    {
      step: 4,
      title: 'Fee Payment',
      description: 'Following the admission interview, successful applicants will be issued an offer letter and fee challan. Payment of the prescribed fee within the stated deadline is mandatory to secure your place in the programme. All payments must be made via authorised banking channels and confirmed by the Finance Department.',
      icon: CreditCard
    },
  ];

  const importantDates = {
    september2026: {
      title: 'September 2026 Intake',
      dates: [
        { event: 'Applications open', date: '01 February 2026' },
        { event: 'Applications close', date: '21 August 2026' },
        { event: 'Registration deadline', date: '07 September 2026' },
        { event: 'Programme starts', date: '14 September 2026' }
      ]
    },
    January2026: {
      title: 'January 2026 Intake',
      dates: [
        { event: 'Applications open', date: '25 October 2025' },
        { event: 'Applications close', date: '06 January 2026' },
        { event: 'Registration deadline', date: '12 January 2026' },
        { event: 'Programme starts', date: '26 January 2026' }
      ]
    }
  };

 const feeStructure = [
  { item: 'Admission Fee', amount: '100,000 PKR' },
  { item: 'Security', amount: '20,000 PKR' },
  { item: 'Total Annual Tuition Fee', amount: '575,000 PKR' },
  {
    note: (
      <span className="text-2xl font-bold text-university-gray italic">
        If paid in two installments
      </span>
    ),
  },
  { item: 'First Installment', amount: '287,500 PKR' },
  { item: 'Second Installment', amount: '287,500 PKR' },
];


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-university-light to-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-university-navy mb-8 tracking-tight">
              Join Our
              <span className="text-university-gold block">Community</span>
            </h1>
            <p className="text-xl md:text-2xl text-university-gray leading-relaxed mb-10">
              Become part of a vibrant academic community where ambition meets opportunity. At ICL, you’ll study world-class UK degrees, engage with inspiring faculty, and build friendships that last a lifetime.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
             
              
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
              Application Process
            </h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
              Follow these simple steps to complete your application
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applicationSteps.map((step, index) => (
              <GlassCard 
                key={index}
                className="text-center group hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-university-gold rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-float">
                  <span className="text-2xl font-bold text-university-navy">{step.step}</span>
                </div>
                
                <step.icon size={48} weight="light" className="mx-auto mb-4 text-university-navy" />
                
                <h3 className="text-xl font-bold text-university-navy mb-3">
                  {step.title}
                </h3>
                
                <p className="text-university-gray leading-relaxed">
                  {step.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      

      {/* Important Dates */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
              Important Dates
            </h2>
            <p className="text-xl text-university-gray max-w-3xl mx-auto">
              Mark your calendar with the following important dates
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* January 2026 Intake */}
              <GlassCard className="overflow-hidden">
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-university-navy mb-6 text-center">
                    {importantDates.January2026.title}
                  </h3>
                  <div className="space-y-4">
                    {importantDates.January2026.dates.map((date, index) => (
                      <div 
                        key={index}
                        className="flex justify-between items-center py-3 border-b border-university-gold/10 last:border-b-0 animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex items-center space-x-3">
                          <CalendarBlank size={20} weight="light" className="text-university-gold" />
                          <span className="text-base font-medium text-university-navy">
                            {date.event}
                          </span>
                        </div>
                        <span className="text-university-gray font-medium text-sm">
                          {date.date}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* September 2026 Intake */}
              <GlassCard className="overflow-hidden">
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-university-navy mb-6 text-center">
                    {importantDates.september2026.title}
                  </h3>
                  <div className="space-y-4">
                    {importantDates.september2026.dates.map((date, index) => (
                      <div 
                        key={index}
                        className="flex justify-between items-center py-3 border-b border-university-gold/10 last:border-b-0 animate-fade-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex items-center space-x-3">
                          <CalendarBlank size={20} weight="light" className="text-university-gold" />
                          <span className="text-base font-medium text-university-navy">
                            {date.event}
                          </span>
                        </div>
                        <span className="text-university-gray font-medium text-sm">
                          {date.date}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Fee, Funding and Payment */}
     <section className="py-20 bg-university-light">
  <div className="container mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-university-navy mb-6">
        Fee, Funding and Payment
      </h2>
      <p className="text-xl text-university-gray max-w-3xl mx-auto">
        The 2026-27 programme fees refer to the January 2026 and September 2026 sessions. On average, fees are subject to year-on-year increase.
      </p>
    </div>

    <div className="max-w-4xl mx-auto">
      <GlassCard className="overflow-hidden">
        <div className="p-8">
          <div className="space-y-4">
            {feeStructure.map((fee, index) => {
              if (fee.note) {
                return (
                  <p
                    key={index}
                    className="text-center text-sm text-university-gray italic py-2 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {fee.note}
                  </p>
                );
              }
              return (
                <div
                  key={index}
                  className="flex justify-between items-center py-4 border-b border-university-gold/10 last:border-b-0 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-4">
                    <CreditCard size={24} weight="light" className="text-university-gold" />
                    <span className="text-lg font-medium text-university-navy">
                      {fee.item}
                    </span>
                  </div>
                  <span className="text-university-gray font-bold text-lg">
                    {fee.amount}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Contact Section */}
          <div className="mt-8 pt-6 border-t border-university-gold/20">
            <div className="text-center">
              <p className="text-university-gray mb-4">
                For detailed payment plans and funding options, please contact our admissions office.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {/* WhatsApp Contact */}
                <div className="flex items-center space-x-3">
                  <WhatsappLogo size={24} className="text-green-500" />
                  <a
                    href="https://wa.me/923214433377"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-university-black hover:text-university-black/90 font-medium"
                  >
                    +92 321 44 333 77
                  </a>
                </div>

                {/* Email Contact */}
                <div className="flex items-center space-x-3">
                  <Envelope size={24} className="text-red-500" />
                  <a
                    href="mailto:askus@icl.edu.pk"
                    className="text-university-black hover:text-university-black/90 font-medium"
                  >
                    askus@icl.edu.pk
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  </div>
</section>


      {/* Online Application CTA */}
      <section className="py-20 bg-university-navy">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Apply?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
            Take the first step toward your future. Our online application 
            process is simple and secure.
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Online Application Portal
            </h3>
            <p className="text-white/80 mb-6">
              Complete your application in minutes with our user-friendly online form. 
              All required documents can be uploaded directly.
            </p>
            
            <NeuroButton 
              size="lg" 
              href="https://form.jotform.com/ICLCollege/OnlineApplicationForm"
              target="_blank"
              className="bg-university-gold hover:bg-university-gold/90 text-university-navy"
            >
              Start Your Application

            </NeuroButton>
          </div>
        </div>
      </section>

     {/* Contact Support */}
<section className="py-20">
  <div className="container mx-auto px-6">
    <div className="text-center">
      <h2 className="text-4xl font-bold text-university-navy mb-6">
        Need Help?
      </h2>
      <p className="text-xl text-university-gray max-w-2xl mx-auto mb-10">
        Our admissions team is here to assist you throughout the application process.
      </p>

      {/* Replaced NeuroButtons with WhatsApp & Email */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        {/* WhatsApp Contact */}
        <div className="flex items-center space-x-3">
          <WhatsappLogo size={28} className="text-green-500" />
          <a
            href="https://wa.me/923214433377"
            target="_blank"
            rel="noopener noreferrer"
            className="text-university-black hover:text-university-black/90 font-medium text-lg"
          >
            +92 321 44 333 77
          </a>
        </div>

        {/* Email Contact */}
        <div className="flex items-center space-x-3">
          <Envelope size={28} className="text-red-500" />
          <a
            href="mailto:askus@icl.edu.pk"
            className="text-university-black hover:text-university-black/90 font-medium text-lg"
          >
            askus@icl.edu.pk
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  );
};

export default Admissions;