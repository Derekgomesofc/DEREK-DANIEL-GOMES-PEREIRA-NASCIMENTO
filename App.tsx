
import React, { useState, useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import Portfolio from './Portfolio';
import Services from './Services';
import Testimonials from './Testimonials';
import Cta from './Cta';
import Footer from './Footer';
import { CartProvider } from './CartContext';
import Cart from './Cart';
import WhatsAppButton from './WhatsAppButton';
import AdminPage from './AdminPage';
import AdminLayout from './AdminLayout';
import ProjectPreviewPage from './ProjectPreviewPage';
import { AuthProvider, useAuth } from './AuthContext';
import AuthModal from './AuthModal';
import AccountPage from './AccountPage';

const AUTH_KEY = 'framecode_admin_auth';

const MainLayout: React.FC = () => {
    return (
        <>
            <Header />
            <Cart />
            <main>
                <Hero />
                <Portfolio />
                <Services />
                <Testimonials />
                <Cta />
            </main>
            <Footer />
            <WhatsAppButton />
        </>
    );
}

const AppContent: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(sessionStorage.getItem(AUTH_KEY) === 'true');
  const { currentUser, openAuthModal } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  
  useEffect(() => {
    const handleAuthChange = () => {
        setIsAdminAuthenticated(sessionStorage.getItem(AUTH_KEY) === 'true');
    };
    window.addEventListener('authchange', handleAuthChange);
    return () => window.removeEventListener('authchange', handleAuthChange);
  }, []);

  useEffect(() => {
    if (route === '#admin/dashboard' && !isAdminAuthenticated) {
      window.location.hash = '#admin';
    } else if (route === '#admin' && isAdminAuthenticated) {
      window.location.hash = '#admin/dashboard';
    } else if (route === '#minha-conta' && !currentUser) {
      // Protect account page
      window.location.hash = '#';
      openAuthModal();
    }
  }, [route, isAdminAuthenticated, currentUser, openAuthModal]);

  const renderContent = () => {
    if (route.startsWith('#preview/')) {
      const projectId = route.substring('#preview/'.length);
      return <ProjectPreviewPage projectId={projectId} />;
    }

    if (route === '#admin/dashboard') {
      return isAdminAuthenticated ? <AdminLayout /> : null;
    }
    
    if (route === '#admin') {
      return !isAdminAuthenticated ? <AdminPage /> : null;
    }

    if (route === '#minha-conta') {
        return currentUser ? <AccountPage /> : null;
    }
    
    return <MainLayout />;
  };

  return (
    <div className="bg-black text-white font-sans antialiased">
        <AuthModal />
        {renderContent()}
    </div>
  );
};


const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
