import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

interface ServicesProps {
  onSelectService: (id: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="py-24 bg-navy-950 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-[19px] font-bold tracking-[0.3em] uppercase mb-3">Our Services</h2>
          <h3 className="text-[33px] md:text-[39px] font-serif font-bold text-white mb-6">맞춤형 보안 솔루션</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-navy-900 border border-white/5 rounded-sm overflow-hidden flex flex-col hover:border-gold-500/50 transition-colors duration-300">
              <div className="h-48 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-gold-400 text-[17px] font-bold uppercase tracking-widest">{service.subtitle}</span>
                </div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                <h4 className="text-[27px] font-bold text-white mb-2">{service.title}</h4>
                <p className="text-gray-400 text-[19px] mb-6 leading-relaxed flex-grow">
                  {service.description}
                </p>
                
                <div className="mb-8 space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-[19px] text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <div className="text-[23px] font-bold text-white mb-4">{service.price}</div>
                  <button
                    onClick={() => {
                      onSelectService(service.id);
                      document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-4 bg-gold-600 hover:bg-gold-500 text-white text-[21px] font-bold rounded-sm shadow-lg shadow-gold-500/20 transition-all transform hover:-translate-y-1"
                  >
                    신청하기
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;