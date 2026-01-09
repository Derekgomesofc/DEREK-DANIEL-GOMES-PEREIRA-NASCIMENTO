
import React, { useState, useRef, useEffect } from 'react';
import { useCart } from './CartContext';
import type { Order, OrderStatus } from './types';

const StatusManager: React.FC<{ order: Order }> = ({ order }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { updateOrderStatus } = useCart();
    const dropdownRef = useRef<HTMLDivElement>(null);

    const statuses: OrderStatus[] = ['Em Análise', 'Aprovado', 'Em Progresso', 'Concluído', 'Cancelado'];

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleStatusChange = (newStatus: OrderStatus) => {
        updateOrderStatus(order.id, newStatus);
        setIsOpen(false);
    }
    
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
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full text-left px-3 py-1 text-sm font-semibold rounded-md border ${getStatusBadgeStyle(order.status)} flex items-center justify-between transition-colors hover:bg-white/10`}
            >
                {order.status}
                <svg className={`w-4 h-4 ml-2 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg z-10">
                    {statuses.map(status => (
                        <button
                            key={status}
                            onClick={() => handleStatusChange(status)}
                            className="w-full text-left block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
                        >
                            {status}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

const AdminDashboard: React.FC = () => {
  const { orders } = useCart();

  const handleNotify = (order: Order) => {
    if (!order.customer.whatsapp) {
      alert('Cliente não forneceu um número de WhatsApp para notificação.');
      return;
    }
    const clientName = order.customer.name.split(' ')[0];
    const message = `Olá ${clientName}, temos uma atualização sobre seu pedido na Frame Code Studio! O status do seu projeto agora é: **${order.status}**. Acesse sua conta em nosso site para mais detalhes.`;
    const phoneNumber = order.customer.whatsapp.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/55${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (orders.length === 0) {
    return (
        <div className="container mx-auto px-6 text-center py-20">
            <h3 className="text-2xl font-bold text-white">Nenhum pedido recebido</h3>
            <p className="text-gray-400 mt-2">Quando um cliente criar um novo pedido, ele aparecerá aqui.</p>
        </div>
    );
  }

  const sortedOrders = [...orders].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <section id="admin-dashboard" className="py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-8">Gerenciador de Pedidos</h2>
        <div className="space-y-6">
          {sortedOrders.map((order) => (
            <div key={order.id} className="bg-gray-900/50 border border-gray-800 rounded-lg p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-2">
                  <h3 className="text-xl font-bold text-white truncate">{order.items.map(i => i.title).join(', ')}</h3>
                   <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30 font-mono">
                    {order.type === 'custom' ? 'Projeto Customizado' : 'Serviço Padrão'}
                   </span>
                </div>
                <div className="text-sm text-gray-400 space-y-1 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-x-3">
                  <span>Cliente: <span className="text-gray-200">{order.customer.name || 'Não informado'}</span></span>
                  <span className="hidden sm:inline text-gray-600">&middot;</span>
                  <a href={`mailto:${order.customer.email}`} className="hover:text-blue-400 block sm:inline">{order.customer.email}</a>
                   {order.customer.whatsapp && (
                    <>
                        <span className="hidden sm:inline text-gray-600">&middot;</span>
                        <span>{order.customer.whatsapp}</span>
                    </>
                   )}
                </div>
                 <div className="text-sm text-gray-500 mt-2">
                    {new Date(order.timestamp).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                {order.idea && <p className="text-gray-300 mt-4 line-clamp-2 bg-black/20 p-3 rounded-md border border-gray-700">{order.idea}</p>}
              </div>

              <div className="w-full md:w-auto flex-shrink-0 flex flex-col sm:flex-row gap-3">
                <div className="w-full sm:w-48">
                    <StatusManager order={order} />
                </div>
                 <button
                    onClick={() => handleNotify(order)}
                    disabled={!order.customer.whatsapp}
                    className="w-full sm:w-auto bg-green-600/50 text-green-300 font-bold py-2 px-4 rounded-md transition-all duration-300 hover:bg-green-600/70 flex items-center justify-center gap-2 disabled:bg-gray-600/50 disabled:text-gray-500 disabled:cursor-not-allowed"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654z"/></svg>
                    Notificar
                  </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
