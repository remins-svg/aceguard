import React, { useEffect, useState, useRef } from 'react';
import { CORE_VALUES } from '../constants';

const CountUp: React.FC<{ end: number; suffix?: string; duration?: number }> = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = end / (duration / 16); // 60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return <div ref={ref}>{count}{suffix}</div>;
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-navy-950 relative scroll-mt-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-gold-500 text-[19px] font-bold tracking-[0.3em] uppercase mb-3">Who We Are</h2>
          <h3 className="text-[33px] md:text-[39px] font-serif font-bold text-white mb-6">
            대한민국 1%를 위한 <br />
            프리미엄 경호 서비스
          </h3>
          <p className="text-gray-400 text-[21px] max-w-2xl mx-auto leading-relaxed">
            에이스가드는 단순한 안전을 넘어 고객의 품격까지 생각합니다.
            수년간의 현장 경험과 체계적인 교육 시스템을 통해 최상의 의전 서비스를 약속드립니다.
          </p>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CORE_VALUES.map((value, index) => (
            <div
              key={index}
              className="bg-navy-900/50 p-8 border border-white/5 hover:border-gold-500/30 transition-all duration-300 group rounded-sm"
            >
              <div className="mb-6 bg-navy-950 w-16 h-16 flex items-center justify-center rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h4 className="text-[23px] font-bold text-white mb-3">{value.title}</h4>
              <p className="text-gray-400 text-[19px] leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Strip */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/10 py-12">
          <div className="text-center">
            <div className="text-[39px] font-bold text-gold-500 mb-2 flex justify-center">
              <CountUp end={10} suffix="+" />
            </div>
            <div className="text-[17px] text-gray-400 uppercase tracking-widest">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-[39px] font-bold text-gold-500 mb-2 flex justify-center">
              <CountUp end={500} suffix="+" />
            </div>
            <div className="text-[17px] text-gray-400 uppercase tracking-widest">Projects Done</div>
          </div>
          <div className="text-center">
            <div className="text-[39px] font-bold text-gold-500 mb-2 flex justify-center">
              <CountUp end={100} suffix="%" />
            </div>
            <div className="text-[17px] text-gray-400 uppercase tracking-widest">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-[39px] font-bold text-gold-500 mb-2 flex justify-center">24/7</div>
            <div className="text-[17px] text-gray-400 uppercase tracking-widest">Emergency Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;