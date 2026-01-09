
import React from 'react';
import type { PortfolioItem, Service, Testimonial } from './types';

// Icons for Services
const BrandingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
  </svg>
);

const MotionIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const WebDesignIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

const generateMockPortfolioItems = (
    category: string, 
    titlePrefix: string, 
    count: number,
    mainWidth: number = 800,
    mainHeight: number = 450,
    galleryWidth: number = 1200,
    galleryHeight: number = 800
): PortfolioItem[] => {
    return Array.from({ length: count }, (_, i) => ({
        id: `${category}-${i + 1}`,
        title: `${titlePrefix} ${i + 1}`,
        imageUrl: `https://picsum.photos/seed/${category}${i}/${mainWidth}/${mainHeight}`,
        description: `Esta é uma descrição detalhada para o projeto ${titlePrefix} ${i + 1}. Exploramos uma nova abordagem visual que alinha a identidade da marca com as tendências de mercado, resultando em um design moderno e impactante que ressoa com o público-alvo. O processo envolveu pesquisa, prototipagem e iteração para garantir a mais alta qualidade.`,
        servicesInvolved: ['Branding', 'UI/UX', 'Direção de Arte'],
        galleryImages: [
            `https://picsum.photos/seed/${category}${i}-gallery1/${galleryWidth}/${galleryHeight}`,
            `https://picsum.photos/seed/${category}${i}-gallery2/${galleryWidth}/${galleryHeight}`,
            `https://picsum.photos/seed/${category}${i}-gallery3/${galleryWidth}/${galleryHeight}`,
            `https://picsum.photos/seed/${category}${i}-gallery4/${galleryWidth}/${galleryHeight}`,
        ],
    }));
};

// Portfolio Data
export const VISUAL_IDENTITY_ITEMS: PortfolioItem[] = generateMockPortfolioItems('visual-identity', 'Projeto de Marca', 8, 450, 800, 800, 1200);
export const MOTION_GRAPHICS_ITEMS: PortfolioItem[] = generateMockPortfolioItems('motion-graphics', 'Animação', 8);
export const ART_DIRECTION_ITEMS: PortfolioItem[] = generateMockPortfolioItems('art-direction', 'Direção de Arte', 8);

export const ALL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  ...VISUAL_IDENTITY_ITEMS,
  ...MOTION_GRAPHICS_ITEMS,
  ...ART_DIRECTION_ITEMS,
];

// Services Data
export const SERVICES: Service[] = [
  {
    id: 1,
    icon: <BrandingIcon />,
    title: 'Identidade Visual',
    description: 'Criamos marcas memoráveis que se conectam com seu público, desde o logo até o guia de estilo completo.',
    price: 3500,
    deliveryTimeDays: 20,
  },
  {
    id: 2,
    icon: <MotionIcon />,
    title: 'Motion Graphics',
    description: 'Damos vida às suas ideias com animações fluidas e impactantes para vídeos, redes sociais e apresentações.',
    price: 2800,
    deliveryTimeDays: 15,
  },
  {
    id: 3,
    icon: <WebDesignIcon />,
    title: 'Web & UI/UX Design',
    description: 'Projetamos interfaces digitais intuitivas e experiências de usuário envolventes que convertem visitantes em clientes.',
    price: 4500,
    deliveryTimeDays: 30,
  },
];

// Testimonials Data
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'A Frame Code Studio elevou nossa marca a um novo patamar. O processo foi criativo, colaborativo e o resultado superou todas as expectativas.',
    name: 'Julia Mendes',
    title: 'CEO da TechNova',
  },
  {
    quote: 'O profissionalismo e a atenção aos detalhes são impressionantes. Eles realmente entendem de design e de como criar uma experiência visual coesa.',
    name: 'Carlos Andrade',
    title: 'Diretor de Marketing da InovaCorp',
  },
  {
    quote: 'Trabalhar com a equipe da Frame Code foi uma das melhores decisões que tomamos. A nova identidade visual revitalizou completamente nossa presença no mercado.',
    name: 'Fernanda Lima',
    title: 'Fundadora da Creative Solutions',
  },
];

// Contact Information
export const WHATSAPP_NUMBER = '5511999998888'; // Formato: DDI + DDD + Número (ex: 5511999998888)
export const WHATSAPP_DEFAULT_MESSAGE = 'Olá! Gostaria de saber mais sobre os serviços da Frame Code Studio.';