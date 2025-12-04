import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Users, Phone, Video, CheckCircle, Scale } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-brand-primary overflow-hidden">
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
          <div className="lg:w-2/3">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-800/50 border border-blue-700 text-blue-100 text-xs font-semibold uppercase tracking-wide mb-6">
              Morocco's #1 Public Procurement Expert
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Master the Art of <br/>
              <span className="text-blue-300">Marchés Publics</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
              Secure more contracts with expert guidance. We help companies and procurement officers navigate complex regulations, compliance, and strategy in Morocco.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/book" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-brand-primary bg-white hover:bg-blue-50 md:text-lg transition shadow-lg">
                Book a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <a href="#services" className="inline-flex items-center justify-center px-8 py-3 border border-blue-400 text-base font-medium rounded-md text-white hover:bg-blue-800 md:text-lg transition">
                Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center grayscale opacity-60">
             {/* Mock Partner Logos - Text for simplicity */}
             <span className="font-bold text-xl text-slate-500">MINISTRY PARTNERS</span>
             <span className="font-bold text-xl text-slate-500">CGEM</span>
             <span className="font-bold text-xl text-slate-500">TGR</span>
             <span className="font-bold text-xl text-slate-500">MAROC PME</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-brand-accent font-semibold tracking-wide uppercase">Expertise</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-brand-primary sm:text-4xl">
              Tailored Consultation Types
            </p>
            <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
              Choose the format that fits your needs, from quick document reviews to in-depth strategy sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              icon={<Video className="h-8 w-8 text-brand-accent" />}
              title="Video Call"
              description="Face-to-face virtual strategy session. Perfect for initial assessments and complex Q&A."
            />
            <ServiceCard 
              icon={<Phone className="h-8 w-8 text-brand-accent" />}
              title="Phone Call"
              description="Quick, efficient guidance on specific regulatory questions or immediate blockers."
            />
            <ServiceCard 
              icon={<Users className="h-8 w-8 text-brand-accent" />}
              title="In-Person Meeting"
              description="Comprehensive workshop or strategy meeting at your office or ours."
            />
            <ServiceCard 
              icon={<FileText className="h-8 w-8 text-brand-accent" />}
              title="Document Review"
              description="Deep dive analysis of your tender documents (CPS, RC) for compliance and optimization."
            />
          </div>
        </div>
      </section>

      {/* Benefits / Why Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-brand-primary tracking-tight sm:text-4xl mb-6">
                Why trust ProPublic Advisor?
              </h2>
              <p className="text-lg text-slate-500 mb-8">
                Navigating the Moroccan public procurement decree can be daunting. We bring years of experience working with both the administration and private sector bidders.
              </p>
              
              <div className="space-y-6">
                <BenefitItem text="Expertise in Decree No. 2-22-431" />
                <BenefitItem text="Proven track record of successful bids" />
                <BenefitItem text="Confidential & compliant advisory" />
                <BenefitItem text="Bilingual support (Arabic & French)" />
              </div>

              <div className="mt-10">
                 <Link to="/book" className="text-brand-accent font-medium hover:text-brand-primary flex items-center">
                   Schedule your first session <ArrowRight className="ml-2 h-4 w-4"/>
                 </Link>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 relative">
               <div className="absolute inset-0 bg-brand-primary transform rotate-3 rounded-2xl opacity-10"></div>
               <div className="relative bg-slate-100 p-8 rounded-2xl border border-slate-200">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="h-12 w-12 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold text-xl">
                      A
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Ali Bensouda</h4>
                      <p className="text-sm text-slate-500">CEO, Atlas Infrastructures</p>
                    </div>
                  </div>
                  <p className="text-slate-600 italic">
                    "ProPublic Advisor helped us restructure our administrative file completely. We went from being rejected on technicalities to winning two major regional tenders in 6 months."
                  </p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to optimize your public procurement strategy?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Book a consultation today. No upfront payment required.
          </p>
          <Link to="/book" className="inline-block bg-white text-brand-primary px-8 py-3 rounded-md font-semibold hover:bg-blue-50 transition shadow-lg">
            Start Booking Process
          </Link>
        </div>
      </section>
    </div>
  );
};

const ServiceCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-300">
    <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed">
      {description}
    </p>
  </div>
);

const BenefitItem = ({ text }: { text: string }) => (
  <div className="flex items-start">
    <div className="flex-shrink-0">
      <CheckCircle className="h-6 w-6 text-green-500" />
    </div>
    <p className="ml-3 text-lg text-slate-600">{text}</p>
  </div>
);

export default HomePage;