
import React from 'react';
import Logo from './Logo';

const AUTH_KEY = 'framecode_admin_auth';

const AdminHeader: React.FC = () => {
    const handleLogout = () => {
        sessionStorage.removeItem(AUTH_KEY);
        // Dispatch a custom event to notify other components of the auth change
        window.dispatchEvent(new Event('authchange'));
        // Change hash to trigger routing back to the homepage
        window.location.hash = '#';
    };

    return (
        <header className="bg-gray-900/50 border-b border-gray-800 sticky top-0 z-10 backdrop-blur-sm">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Logo className="h-8 w-auto" />
                    <span className="text-gray-500">/</span>
                    <h1 className="text-xl font-bold text-white">Gerenciador de Pedidos</h1>
                </div>
                <div className="flex items-center gap-4">
                    <a href="/#" className="text-sm text-gray-300 hover:text-white transition-colors">
                        Voltar ao Site
                    </a>
                    <button
                        onClick={handleLogout}
                        className="text-sm bg-red-800/50 hover:bg-red-800 text-red-300 font-semibold px-4 py-2 rounded-md transition-colors"
                    >
                        Sair
                    </button>
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
