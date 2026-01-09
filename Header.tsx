
import React, { useState, useEffect, useRef } from 'react';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import Logo from './Logo';

const AUTH_KEY = 'framecode_admin_auth';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItems, toggleCart } = useCart();
  const { currentUser, logout, openAuthModal } = useAuth();
  const [isAccountMenuOpen, setAccountMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const checkAdminAuth = () => setIsAdmin(sessionStorage.getItem(AUTH_KEY) === 'true');
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('authchange', checkAdminAuth);
    checkAdminAuth();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('authchange', checkAdminAuth);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setAccountMenuOpen(false);
    setIsMobileMenuOpen(false);
  }

  const navLinks = [
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-black/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="z-50">
            <Logo className="h-6 md:h-8 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{link.name}</a>
            ))}
            {isAdmin && (
              <a href="#admin/dashboard" className="text-sm text-yellow-400 hover:text-yellow-300 font-semibold transition-colors">
                Admin
              </a>
            )}
          </nav>

          <div className="flex items-center space-x-3 md:space-x-6">
            <div className="hidden md:flex items-center space-x-4">
               {currentUser ? (
                <div className="relative" ref={menuRef}>
                  <button onClick={() => setAccountMenuOpen(!isAccountMenuOpen)} className="flex items-center gap-2 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 bg-white/10 rounded-full p-1.5 hover:bg-white/20 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </button>
                  {isAccountMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-lg shadow-2xl py-2 z-50 overflow-hidden">
                      <a href="#minha-conta" onClick={() => setAccountMenuOpen(false)} className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/10 transition-colors">Minha Conta</a>
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-900/20 transition-colors">Sair</button>
                    </div>
                  )}
                </div>
              ) : (
                <button onClick={openAuthModal} className="text-sm text-gray-300 hover:text-white font-semibold transition-colors">Entrar</button>
              )}
               <button onClick={toggleCart} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all active:scale-95 shadow-lg shadow-blue-500/20">
                Iniciar Projeto
              </button>
            </div>
            
            <button onClick={toggleCart} className="relative text-gray-300 hover:text-white transition-colors p-1" aria-label="Abrir carrinho">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-7 md:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 flex items-center justify-center h-4 w-4 md:h-5 md:w-5 bg-blue-600 text-white text-[10px] md:text-xs font-bold rounded-full animate-pulse">
                  {cartItems.length}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white z-50 p-1"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 bg-black z-40 flex flex-col items-center justify-center space-y-8 transition-all duration-500 ease-in-out md:hidden ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <nav className="flex flex-col items-center space-y-6">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold text-white hover:text-blue-500 transition-colors">{link.name}</a>
          ))}
          {currentUser && (
            <a href="#minha-conta" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold text-white hover:text-blue-500 transition-colors">Minha Conta</a>
          )}
          {isAdmin && (
            <a href="#admin/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-bold text-yellow-400">Painel Admin</a>
          )}
        </nav>
        <div className="flex flex-col w-full px-12 space-y-4">
          {!currentUser ? (
            <button onClick={() => { openAuthModal(); setIsMobileMenuOpen(false); }} className="w-full border border-white/20 text-white font-bold py-4 rounded-xl">Entrar</button>
          ) : (
            <button onClick={handleLogout} className="w-full border border-red-500/50 text-red-500 font-bold py-4 rounded-xl">Sair da Conta</button>
          )}
          <button onClick={() => { toggleCart(); setIsMobileMenuOpen(false); }} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 rounded-xl">Iniciar Projeto</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
