import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingCTA: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Kakao Button */}
      <a
        href="#"
        className="flex items-center justify-center w-14 h-14 bg-[#FAE100] hover:bg-[#F9E000]/90 text-black rounded-full shadow-lg shadow-black/50 transition-transform hover:scale-110 group relative"
        aria-label="KakaoTalk Consultation"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
        <span className="absolute right-full mr-3 bg-white text-black px-3 py-1 rounded-sm text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
          실시간 상담
        </span>
      </a>
    </div>
  );
};

export default FloatingCTA;