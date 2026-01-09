
import React, { useState, useEffect, useRef } from 'react';
import { TESTIMONIALS } from './constants';

const Testimonials: React.FC = () => {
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
      id="depoimentos"
      ref={sectionRef}
      className={`py-20 md:py-32 bg-gray-900/50 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">O que nossos clientes dizem</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">
            Parcerias de sucesso que geraram resultados incríveis.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div 
              key={index}
              className="rounded-lg p-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_auto] animated-gradient-border transition-all duration-300"
            >
              <div className="bg-gray-900 p-8 rounded-[6px] flex flex-col h-full transition-transform duration-300 hover:-translate-y-1">
                <div className="flex-grow">
                  <svg className="w-10 h-10 text-blue-500 mb-4" viewBox="0 0 44 32" fill="currentColor">
                    <path d="M0 32C0 25.373 2.24 19.373 6.72 14C11.2 8.627 16.64 5.24 23.04 3.84L24.64 8.64C20.48 9.6 17.28 11.52 15.04 14.4C12.8 17.28 11.68 20.667 11.68 24.56V32H0ZM22.4 32C22.4 25.373 24.64 19.373 29.12 14C33.6 8.627 39.04 5.24 45.44 3.84L47.04 8.64C42.88 9.6 39.68 11.52 37.44 14.4C35.2 17.28 34.08 20.667 34.08 24.56V32H22.4Z"/>
                  </svg>
                  <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                </div>
                <div className="mt-6">
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
