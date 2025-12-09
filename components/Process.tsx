import React from 'react';
import { SITE_IMAGES } from '../constants';

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-navy-950 border-t border-white/5 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Content */}
          <div className="w-full lg:w-1/2">
             <div className="mb-12">
               <h2 className="text-gold-500 text-[19px] font-bold tracking-[0.3em] uppercase mb-3">Our Standards</h2>
               <h3 className="text-[33px] md:text-[39px] font-serif font-bold text-white leading-tight">
                 타협하지 않는 <br/>
                 엄격한 요원 선발 기준
               </h3>
             </div>

             <div className="space-y-10">
               <div className="flex gap-6 group">
                 <div className="text-[50px] font-black text-white/10 leading-none group-hover:text-gold-500/20 transition-colors">01</div>
                 <div>
                   <h4 className="text-[23px] font-bold text-white mb-2">신원 검증</h4>
                   <p className="text-gray-400 text-[19px] leading-relaxed">
                     범죄 경력 조회 및 신용도 평가를 철저히 진행하여<br/> 
                     결격 사유가 없는 인원만을 선발합니다.
                   </p>
                 </div>
               </div>
               
               <div className="flex gap-6 group">
                 <div className="text-[50px] font-black text-white/10 leading-none group-hover:text-gold-500/20 transition-colors">02</div>
                 <div>
                   <h4 className="text-[23px] font-bold text-white mb-2">무도 및 체력</h4>
                   <p className="text-gray-400 text-[19px] leading-relaxed">
                     태권도, 유도, 검도 등 공인 3단 이상의<br/>
                     유단자 및 특수부대 출신 우대 채용.
                   </p>
                 </div>
               </div>

               <div className="flex gap-6 group">
                 <div className="text-[50px] font-black text-white/10 leading-none group-hover:text-gold-500/20 transition-colors">03</div>
                 <div>
                   <h4 className="text-[23px] font-bold text-white mb-2">인성 및 서비스</h4>
                   <p className="text-gray-400 text-[19px] leading-relaxed">
                     압박 면접을 통해 위기 대처 능력을 검증하고<br/>
                     VIP 응대를 위한 매너 교육을 이수합니다.
                   </p>
                 </div>
               </div>
             </div>
          </div>

          {/* Right Side: Image */}
          <div className="w-full lg:w-1/2">
             <div className="relative rounded-sm overflow-hidden border-2 border-gold-500/30 shadow-2xl animate-shimmer-border h-[600px]">
               <img 
                 src={SITE_IMAGES.process} 
                 alt="Security Training" 
                 className="w-full h-full object-cover grayscale"
               />
               <div className="absolute inset-0 bg-navy-950/20"></div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Process;