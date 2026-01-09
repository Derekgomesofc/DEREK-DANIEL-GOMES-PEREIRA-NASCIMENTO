
import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import Logo from './Logo';

const AuthModal: React.FC = () => {
    const { isAuthModalOpen, closeAuthModal, login, signup } = useAuth();
    const [isLoginView, setIsLoginView] = useState(true);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        if (isLoginView) {
            const success = login(email, password);
            if (!success) {
                setError('E-mail ou senha inválidos.');
            }
        } else {
            const name = formData.get('name') as string;
            const success = signup(name, email, password);
             if (!success) {
                setError('Um usuário com este e-mail já existe.');
            }
        }
    };

    if (!isAuthModalOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={closeAuthModal}
        >
            <div 
                className="w-full max-w-md bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 p-8 transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-6">
                     <Logo className="h-8" />
                     <button onClick={closeAuthModal} className="text-gray-500 hover:text-white">&times;</button>
                </div>

                <h2 className="text-2xl font-bold text-white text-center mb-2">
                    {isLoginView ? 'Bem-vindo de volta' : 'Crie sua conta'}
                </h2>
                <p className="text-gray-400 text-center mb-6">
                    {isLoginView ? 'Acesse sua conta para ver seus projetos.' : 'Para iniciar e acompanhar seus projetos.'}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLoginView && (
                         <div>
                            <label htmlFor="name" className="sr-only">Nome</label>
                            <input type="text" name="name" id="name" required placeholder="Seu nome completo" className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500" />
                        </div>
                    )}
                    <div>
                        <label htmlFor="email" className="sr-only">Email</label>
                        <input type="email" name="email" id="email" required placeholder="seuemail@exemplo.com" className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500" />
                    </div>
                     <div>
                        <label htmlFor="password" className="sr-only">Password</label>
                        <input type="password" name="password" id="password" required placeholder="Sua senha" className="w-full bg-gray-800 border border-gray-700 rounded-md p-3 text-white placeholder-gray-500" />
                    </div>
                    {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                    <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-md">
                        {isLoginView ? 'Entrar' : 'Cadastrar'}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-400 mt-6">
                    {isLoginView ? 'Não tem uma conta?' : 'Já tem uma conta?'}
                    <button onClick={() => { setIsLoginView(!isLoginView); setError(''); }} className="font-semibold text-blue-500 hover:text-blue-400 ml-1">
                        {isLoginView ? 'Cadastre-se' : 'Entrar'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default AuthModal;
