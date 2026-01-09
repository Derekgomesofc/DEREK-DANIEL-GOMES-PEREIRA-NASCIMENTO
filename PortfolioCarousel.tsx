
import React, { useRef } from 'react';
import type { PortfolioItem } from './types';

interface PortfolioCarouselProps {
  title: string;
  items: PortfolioItem[];
  aspectRatio?: 'video' | 'portrait';
}

const PortfolioCarousel: React.FC<PortfolioCarouselProps> = ({ title, items, aspectRatio = 'video' }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const containerWidthClass = aspectRatio === 'portrait' ? 'w-[140px] xs:w-[180px] md:w-56' : 'w-[240px] xs:w-[280px] md:w-80';
  const aspectClass = aspectRatio === 'portrait' ? 'aspect-[9/16]' : 'aspect-video';

  return (
    <div className="relative group">
      <div className="flex items-center justify-between px-4 md:px-12 mb-4 md:mb-6">
        <h2 className="text-xl md:text-3xl font-bold text-white tracking-tight">{title}</h2>
        <div className="hidden md:flex space-x-2">
            <button onClick={() => scroll('left')} className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg></button>
            <button onClick={() => scroll('right')} className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg></button>
        </div>
      </div>
      
      <div 
        ref={scrollContainerRef} 
        className="flex overflow-x-auto pb-6 space-x-3 md:space-x-4 px-4 md:px-12 no-scrollbar scroll-smooth snap-x snap-mandatory"
      >
        {items.map((item) => (
          <a 
            key={item.id} 
            href={`/#preview/${item.id}`} 
            className={`group/item relative flex-shrink-0 ${containerWidthClass} ${aspectClass} cursor-pointer overflow-hidden rounded-xl bg-gray-900 snap-start`}
          >
            <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover/item:scale-110 opacity-80 group-hover/item:opacity-100"
                loading="lazy"
            />
            
            {/* Hover State: Icon & Title */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover/item:opacity-100 transition-all duration-300 flex flex-col justify-end p-4 md:p-6">
              <div className="mb-2 w-8 h-8 md:w-12 md:h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-6 md:w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-white text-sm md:text-xl font-bold truncate">{item.title}</h3>
            </div>

            {/* Mobile Title (Always visible but subtler) */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent md:hidden pointer-events-none">
              <h3 className="text-white text-[10px] font-semibold truncate opacity-60">{item.title}</h3>
            </div>

            {/* Glowing bottom line */}
            <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" style={{ width: '40%' }}></div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default PortfolioCarousel;
