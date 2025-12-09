import React, { useState } from 'react';
import { PORTFOLIO } from '../constants';
import { PortfolioItem } from '../types';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState<PortfolioItem | null>(null);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);

  const openLightbox = (item: PortfolioItem) => {
    setSelectedPortfolioItem(item);
    setCurrentGalleryIndex(0);
  };

  const closeLightbox = () => {
    setSelectedPortfolioItem(null);
    setCurrentGalleryIndex(0);
  };
  
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPortfolioItem) {
      const gallery = selectedPortfolioItem.gallery || [selectedPortfolioItem.image];
      setCurrentGalleryIndex((prev) => (prev + 1) % gallery.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPortfolioItem) {
      const gallery = selectedPortfolioItem.gallery || [selectedPortfolioItem.image];
      setCurrentGalleryIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
    }
  };

  // Helper to get current image URL safely
  const getCurrentImage = () => {
    if (!selectedPortfolioItem) return '';
    const gallery = selectedPortfolioItem.gallery || [selectedPortfolioItem.image];
    return gallery[currentGalleryIndex];
  };

  return (
    <section id="portfolio" className="py-24 bg-navy-900 scroll-mt-24 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-gold-500 text-[19px] font-bold tracking-[0.3em] uppercase mb-3">Our Track Record</h2>
            <h3 className="text-[33px] md:text-[39px] font-serif font-bold text-white">주요 수행 실적</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {PORTFOLIO.map((item) => (
            <div 
              key={item.id} 
              onClick={() => openLightbox(item)}
              className="group relative overflow-hidden rounded-sm cursor-pointer aspect-video shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-90 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-gold-500 text-[17px] font-bold tracking-widest uppercase mb-2 block">
                  {item.category} | {item.date}
                </span>
                <h4 className="text-[27px] font-bold text-white mb-2">{item.title}</h4>
                <div className="flex items-center gap-2">
                   <div className="h-0.5 w-8 bg-gold-500 transition-all duration-300 group-hover:w-16"></div>
                   <span className="text-[17px] text-gray-300 uppercase tracking-widest group-hover:text-white transition-colors">View Gallery</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Download Button moved to bottom */}
        <div className="flex justify-center">
          <button className="flex items-center gap-2 px-10 py-4 bg-gold-600 hover:bg-gold-500 text-white text-[23px] font-bold rounded-sm shadow-lg shadow-gold-500/20 transition-all transform hover:-translate-y-1 group">
            <Download className="w-6 h-6" />
            <span>실적소개서 다운로드</span>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPortfolioItem && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={closeLightbox}>
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-10"
          >
            <X className="w-10 h-10" />
          </button>

          <div className="relative w-full max-w-6xl aspect-video bg-black rounded-sm overflow-hidden shadow-2xl border border-white/10" onClick={e => e.stopPropagation()}>
             <img 
               src={getCurrentImage()} 
               alt={selectedPortfolioItem.title}
               className="w-full h-full object-contain animate-fade-in"
             />
             
             {/* Navigation */}
             <button 
               onClick={prevImage}
               className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-gold-500/80 text-white rounded-full transition-all backdrop-blur-sm group"
             >
               <ChevronLeft className="w-8 h-8 group-hover:scale-110 transition-transform" />
             </button>
             <button 
               onClick={nextImage}
               className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-gold-500/80 text-white rounded-full transition-all backdrop-blur-sm group"
             >
               <ChevronRight className="w-8 h-8 group-hover:scale-110 transition-transform" />
             </button>

             {/* Caption & Counter */}
             <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-8 text-white flex justify-between items-end">
                <div>
                  <h3 className="text-[33px] font-bold mb-1">{selectedPortfolioItem.title}</h3>
                  <p className="text-gray-300 text-[19px]">{selectedPortfolioItem.category} - {selectedPortfolioItem.date}</p>
                </div>
                <div className="text-gold-500 font-mono text-[23px] font-bold">
                  {currentGalleryIndex + 1} <span className="text-gray-500 text-[19px] mx-1">/</span> {(selectedPortfolioItem.gallery?.length || 1)}
                </div>
             </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;