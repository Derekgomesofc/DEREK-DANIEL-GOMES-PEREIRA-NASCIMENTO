
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[90vh] md:h-screen flex items-center justify-center text-center bg-black relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[1.1] md:leading-tight">
          Design que <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Inspira</span> o Futuro.
        </h1>
        <p className="text-base md:text-xl text-gray-400 mt-6 md:mt-8 max-w-2xl mx-auto px-4">
          Criamos experiências visuais extraordinárias para marcas que lideram o amanhã. Do conceito à execução impecável.
        </p>
        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all active:scale-95">
            Ver Portfólio
          </a>
          <a href="#servicos" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all active:scale-95">
            Conhecer Serviços
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
