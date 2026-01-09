
import React, { useState, useEffect, useRef } from 'react';
import PortfolioCarousel from './PortfolioCarousel';
import { VISUAL_IDENTITY_ITEMS, MOTION_GRAPHICS_ITEMS, ART_DIRECTION_ITEMS } from './constants';

const Portfolio: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className={`py-20 md:py-32 space-y-16 overflow-hidden transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <PortfolioCarousel title="Identidade Visual" items={VISUAL_IDENTITY_ITEMS} aspectRatio="portrait" />
      <PortfolioCarousel title="Motion Graphics" items={MOTION_GRAPHICS_ITEMS} />
      <PortfolioCarousel title="Direção de Arte" items={ART_DIRECTION_ITEMS} />
    </section>
  );
};

export default Portfolio;
