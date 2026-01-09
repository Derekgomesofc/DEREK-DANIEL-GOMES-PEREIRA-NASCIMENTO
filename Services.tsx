
import React, { useState, useEffect, useRef } from 'react';
import { SERVICES } from './constants';
import { useCart } from './CartContext';

const Services: React.FC = () => {
  const { addToCart, cartItems } = useCart();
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
      id="servicos"
      ref={sectionRef}
      className={`py-20 md:py-32 bg-black transition-all duration-1000 ease-out px-4 md:px-0 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="container mx-auto">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-blue-500 font-bold tracking-widest uppercase text-xs mb-3 block">Expertise</span>
          <h2 className="text-3xl md:text-6xl font-black text-white tracking-tight">Nossos Serviços</h2>
          <p className="text-base md:text-lg text-gray-400 mt-4 max-w-2xl mx-auto px-4">
            Soluções completas de design para construir marcas que dominam o mercado digital.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service) => {
            const isInCart = cartItems.some((item) => item.id === service.id);
            return (
              <div 
                key={service.id}
                className="group rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-transparent hover:from-blue-600 transition-all duration-500"
              >
                <div 
                  className="bg-zinc-950 rounded-[23px] flex flex-col h-full overflow-hidden transition-all duration-500 group-hover:bg-black p-6 md:p-8"
                >
                  <div className="mb-6 md:mb-8 bg-blue-600/10 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-500">
                    <div className="text-white group-hover:scale-110 transition-transform duration-500">
                      {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-blue-500 transition-colors">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">{service.description}</p>
                  
                  <div className="mt-auto space-y-4">
                     <div className="flex items-baseline gap-2">
                        <span className="text-2xl md:text-3xl font-black text-white">{service.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                        <span className="text-gray-500 text-xs">/projeto</span>
                     </div>
                     <button
                       onClick={() => addToCart(service)}
                       disabled={isInCart}
                       className={`w-full font-bold py-3.5 md:py-4 rounded-xl transition-all active:scale-95 ${
                         isInCart
                           ? 'bg-zinc-800 text-gray-500 cursor-not-allowed'
                           : 'bg-white text-black hover:bg-blue-600 hover:text-white'
                       }`}
                     >
                       {isInCart ? 'No Carrinho' : 'Escolher Serviço'}
                     </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
