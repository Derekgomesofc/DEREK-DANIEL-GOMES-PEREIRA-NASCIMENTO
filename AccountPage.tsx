
import React from 'react';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';
import type { OrderStatus } from './types';
import Header from './Header';
import Footer from './Footer';

const AccountPage: React.FC = () => {
    const { currentUser } = useAuth();
    const { getOrdersByUserId } = useCart();

    if (!currentUser) {
        window.location.hash = '#';
        return null;
    }

    const userOrders = getOrdersByUserId(currentUser.uid);

    const getStatusBadgeStyle = (status: OrderStatus) => {
        switch (status) {
          case 'Em Análise': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
          case 'Aprovado': return 'bg-green-500/20 text-green-300 border-green-500/30';
          case 'Em Progresso': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
          case 'Concluído': return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
          case 'Cancelado': return 'bg-red-500/20 text-red-300 border-red-500/30';
          default: return 'bg-gray-700 text-gray-200';
        }
    };

    return (
        <div className="bg-black min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-6 pt-32 pb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Minha Conta</h1>
                <p className="text-lg text-gray-400 mb-12">Bem-vindo(a) de volta, {currentUser.name.split(' ')[0]}. Aqui estão seus projetos.</p>
                
                <div className="space-y-6">
                    {userOrders.length > 0 ? (
                        userOrders.map(order => (
                             <div key={order.id} className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-4 mb-1">
                                        <h3 className="text-xl font-bold text-white">{order.items.map(i => i.title).join(', ')}</h3>
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadgeStyle(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                       Pedido em {new Date(order.timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                                    </p>
                                </div>
                                <div className="text-right">
                                     <p className="text-lg font-bold text-white">{order.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                         <div className="text-center py-16 border-2 border-dashed border-gray-800 rounded-lg">
                             <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                             <h3 className="mt-2 text-xl font-medium text-white">Nenhum projeto encontrado</h3>
                             <p className="mt-1 text-gray-400">Você ainda não iniciou nenhum projeto conosco.</p>
                             <div className="mt-6">
                                <a href="/#" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-md transition-colors">
                                    Ver Serviços
                                </a>
                             </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default AccountPage;
