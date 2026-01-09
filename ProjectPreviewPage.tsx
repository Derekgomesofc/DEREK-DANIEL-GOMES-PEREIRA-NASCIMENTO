
import React from 'react';
import { ALL_PORTFOLIO_ITEMS } from './constants';
import Logo from './Logo';
import Footer from './Footer';

interface ProjectPreviewPageProps {
  projectId: string;
}

const ProjectPreviewPage: React.FC<ProjectPreviewPageProps> = ({ projectId }) => {
  const project = ALL_PORTFOLIO_ITEMS.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="flex flex-col min-h-screen bg-black text-white items-center justify-center p-6">
        <Logo className="h-20 mb-8" />
        <h1 className="text-3xl font-bold mb-4 text-center">Projeto não encontrado</h1>
        <p className="text-gray-400 mb-8 text-center">O projeto que você está procurando não existe ou foi movido.</p>
        <a href="/#" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-md transition-colors">
          Voltar para Home
        </a>
      </div>
    );
  }

  return (
    <div className="bg-black text-white">
      <header className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/#">
            <Logo className="h-8 w-auto" />
          </a>
          <a href="/#portfolio" className="text-sm bg-gray-700 hover:bg-gray-600 text-white font-semibold px-4 py-2 rounded-md transition-colors">
            Voltar ao Portfólio
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          className="h-[60vh] md:h-[80vh] bg-cover bg-center flex items-end p-6 md:p-12"
          style={{ backgroundImage: `linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0.1)), url(${project.imageUrl})` }}
        >
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">{project.title}</h1>
          </div>
        </section>

        {/* Project Details */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-white mb-4">Sobre o Projeto</h2>
                <p className="text-gray-300 leading-relaxed">{project.description}</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Serviços</h3>
                <div className="flex flex-wrap gap-3">
                  {project.servicesInvolved.map(service => (
                    <span key={service} className="bg-gray-800 text-gray-300 text-sm font-medium px-4 py-2 rounded-full border border-gray-700">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="pb-16 md:pb-24">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Galeria do Projeto</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {project.galleryImages.map((image, index) => (
                <div key={index} className="aspect-video overflow-hidden rounded-lg shadow-lg group transform transition-transform duration-300 hover:scale-105">
                  <img src={image} alt={`Imagem da galeria ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectPreviewPage;
