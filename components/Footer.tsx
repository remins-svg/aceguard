import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const Footer: React.FC = () => {
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);

  return (
    <footer id="contact" className="bg-navy-950 border-t border-white/10 pt-20 pb-10 scroll-mt-24">
      <div className="container mx-auto px-4">
        
        {/* Map Section */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <h2 className="text-gold-500 text-[19px] font-bold tracking-[0.3em] uppercase mb-3">Location</h2>
              <h3 className="text-[33px] font-serif font-bold text-white mb-6">오시는 길</h3>
              
              {/* Location Tabs */}
              <div className="flex gap-4 mb-6 border-b border-gray-800">
                {COMPANY_INFO.locations.map((loc, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveLocationIndex(index)}
                    className={`pb-2 text-[19px] font-bold transition-colors ${
                      activeLocationIndex === index 
                        ? 'text-gold-500 border-b-2 border-gold-500' 
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    {loc.name.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Active Location Info */}
              <address className="not-italic space-y-5 text-gray-400 text-[20px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-gold-500 mt-1 flex-shrink-0" />
                  <div>
                    <span className="block text-white font-bold mb-1">{COMPANY_INFO.locations[activeLocationIndex].name}</span>
                    <p>{COMPANY_INFO.locations[activeLocationIndex].address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6 text-gold-500 flex-shrink-0" />
                  <p>{COMPANY_INFO.locations[activeLocationIndex].phone}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-gold-500 flex-shrink-0" />
                  <p>{COMPANY_INFO.locations[activeLocationIndex].email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-gold-500 flex-shrink-0" />
                  <p>09:00 - 18:00 (24시간 긴급출동)</p>
                </div>
              </address>
            </div>

            {/* Map Display */}
            <div className="md:w-2/3 h-[400px] bg-gray-800 rounded-sm overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-500 border border-white/5">
              <iframe 
                key={activeLocationIndex} // Re-render when location changes
                src={COMPANY_INFO.locations[activeLocationIndex].mapUrl}
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy"
                title={`${COMPANY_INFO.locations[activeLocationIndex].name} Map`}
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-[17px] text-gray-500">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p className="mb-2">
              (주)에이스가드 | 대표이사: 김철수 | 사업자등록번호: 123-45-67890
            </p>
            <p>
              Copyright © 2024 ACEGUARD Security Service. All rights reserved.
            </p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">이메일무단수집거부</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;