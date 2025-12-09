import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { HERO_SLIDES } from '../constants';
import { getStoredHeroSlides } from '../utils/imageStorage';

const Hero: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [slides, setSlides] = useState(HERO_SLIDES);

  useEffect(() => {
    // 저장된 이미지가 있으면 사용, 없으면 기본값 사용
    const stored = getStoredHeroSlides();
    if (stored) {
      setSlides(stored);
    }
  }, []);

  // 슬라이드 변경 시 저장된 이미지 다시 확인
  useEffect(() => {
    const handleStorageChange = () => {
      const stored = getStoredHeroSlides();
      if (stored) {
        setSlides(stored);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // 커스텀 이벤트 리스너 (같은 탭에서 저장 시)
    window.addEventListener('heroImagesUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('heroImagesUpdated', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image Slider */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlideIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          {/* Lightly covered #030617 overlay */}
          <div className="absolute inset-0 bg-[#030617]/50"></div>
        </div>
      ))}

      {/* Content Slider */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        {slides.map((slide, index) => (
            <div 
              key={index}
              className={`transition-all duration-700 absolute inset-x-0 top-1/2 -translate-y-1/2 ${
                index === currentSlideIndex 
                  ? 'opacity-100 translate-y-[-50%] pointer-events-auto' 
                  : 'opacity-0 translate-y-[-40%] pointer-events-none'
              }`}
            >
              {/* Subtitle */}
              <div className={`mb-6 inline-block ${index === currentSlideIndex ? 'animate-fade-in-up' : 'opacity-0'}`}>
                <span className="px-4 py-1 border border-gold-500/50 rounded-full text-xs tracking-[0.3em] uppercase bg-[#030617]/50 backdrop-blur-sm">
                  <span className="gold-gradient font-bold">{slide.subtitle}</span>
                </span>
              </div>
              
              {/* Title */}
              <h1 className={`text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight whitespace-pre-wrap ${index === currentSlideIndex ? 'animate-fade-in-up [animation-delay:200ms] opacity-0' : 'opacity-0'}`} style={{ animationFillMode: 'forwards' }}>
                {slide.title.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {/* Removed gold-gradient, changed to text-gold-500 */}
                    {i === 1 ? <span className="text-gold-500">{line}</span> : line}
                    <br className={i < slide.title.split('\n').length - 1 ? 'block' : 'hidden'}/>
                  </React.Fragment>
                ))}
              </h1>
              
              {/* Description */}
              <p className={`text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed whitespace-pre-wrap ${index === currentSlideIndex ? 'animate-fade-in-up [animation-delay:400ms] opacity-0' : 'opacity-0'}`} style={{ animationFillMode: 'forwards' }}>
                {slide.description}
              </p>

              {/* Buttons */}
              <div className={`flex flex-col sm:flex-row gap-4 justify-center ${index === currentSlideIndex ? 'animate-fade-in-up [animation-delay:600ms] opacity-0' : 'opacity-0'}`} style={{ animationFillMode: 'forwards' }}>
                <a
                  href="#payment"
                  className="px-8 py-4 bg-gold-600 hover:bg-gold-500 text-white text-lg font-bold rounded-sm transition-all transform hover:-translate-y-1 shadow-xl shadow-gold-500/20"
                >
                  서비스 신청 바로가기
                </a>
                <a
                  href="#about"
                  className="px-8 py-4 border border-white/20 hover:border-gold-500 hover:text-gold-500 text-white text-lg font-medium rounded-sm transition-all backdrop-blur-sm bg-white/5"
                >
                  회사 소개 보기
                </a>
              </div>
            </div>
        ))}
        
        {/* Invisible Spacer to keep container height correct if all slides are absolute */}
        <div className="opacity-0 pointer-events-none py-32">
             <h1 className="text-7xl mb-6">Spacer</h1>
             <p className="mb-10">Spacer Content</p>
             <div className="py-4">Buttons</div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlideIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlideIndex ? 'bg-gold-500 w-8' : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50 z-20">
        <ChevronDown className="w-8 h-8 text-white" />
      </div>
    </section>
  );
};

export default Hero;