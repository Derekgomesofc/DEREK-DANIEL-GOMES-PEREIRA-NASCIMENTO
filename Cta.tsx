
import React, { useState, useEffect, useRef } from 'react';
import { useCart } from './CartContext';

const Cta: React.FC = () => {
  const { toggleCart } = useCart();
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
      { threshold: 0.2 }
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
      id="contato"
      ref={sectionRef}
      className={`py-20 md:py-32 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="container mx-auto px-6 text-center">
        <div className="bg-gradient-to-r from-blue-700 to-purple-700 rounded-xl py-12 px-8">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Pronto para dar vida à sua ideia?
          </h2>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Seja um projeto do zero ou um dos nossos serviços, estamos prontos para começar.
          </p>
          <button 
            onClick={toggleCart}
            className="bg-white text-blue-700 font-bold py-3 px-8 rounded-lg text-lg hover:bg-slate-100 hover:scale-105 transform transition-all duration-300 shadow-lg"
          >
            Inicie seu Projeto
          </button>
        </div>
      </div>
    </section>
  );
};

export default Cta;
