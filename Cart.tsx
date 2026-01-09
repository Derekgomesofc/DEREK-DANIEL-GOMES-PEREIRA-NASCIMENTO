
import React, { useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { WHATSAPP_NUMBER } from './constants';
import DemandForm from './DemandForm';
import { useAuth } from './AuthContext';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';
type CartView = 'summary' | 'payment';
type EmptyCartView = 'options' | 'form';

const Cart: React.FC = () => {
  const { isCartOpen, toggleCart, cartItems, removeFromCart, startServiceOrder, clearCart, orders, lastCompletedOrderId, setLastCompletedOrderId } = useCart();
  const { currentUser, openAuthModal } = useAuth();
  
  const [cartFormStatus, setCartFormStatus] = useState<FormStatus>('idle');
  const [cartFileNames, setCartFileNames] = useState<string[]>([]);
  const [demandFormStatus, setDemandFormStatus] = useState<FormStatus>('idle');
  
  const [view, setView] = useState<CartView>('summary');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [emptyCartView, setEmptyCartView] = useState<EmptyCartView>('options');

  const numericTotalPrice = cartItems.reduce((total, item) => total + item.price, 0);
  const totalPrice = numericTotalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const maxDeliveryDays = cartItems.reduce((max, item) => Math.max(max, item.deliveryTimeDays), 0);
  
  // When cart opens, if there's a last order ID, keep showing success, otherwise reset to options.
  useEffect(() => {
    if (isCartOpen) {
      if (!lastCompletedOrderId) {
        setEmptyCartView('options');
        setDemandFormStatus('idle');
        setView('summary');
      }
    }
  }, [isCartOpen, lastCompletedOrderId]);
  
  const handleCartFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setCartFileNames(files.map((file: File) => file.name));
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentUser) {
      openAuthModal();
      return;
    }
    setCartFormStatus('loading');
    setTimeout(() => {
      startServiceOrder(currentUser.uid, paymentMethod === 'pix' ? 'PIX' : 'Cartão');
      setCartFormStatus('idle');
      setView('summary'); // Reset view for next time
    }, 2000);
  };
  
  const renderEmptyCart = () => {
    if (demandFormStatus === 'success') {
      return (
        <div className="flex flex-col h-full text-center items-center justify-center p-6">
          <svg className="w-16 h-16 text-green-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-2xl font-bold text-white">Ideia Enviada!</h3>
          <p className="text-gray-400 mt-2">Obrigado! Acompanhe o status em "Minha Conta".</p>
          <div className="mt-6 w-full max-w-xs space-y-3">
              <a
                href="#minha-conta"
                onClick={toggleCart}
                className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 hover:bg-blue-700 flex items-center justify-center"
              >
                Ver Meus Pedidos
              </a>
               <button
                  onClick={() => { setDemandFormStatus('idle'); setEmptyCartView('options'); setLastCompletedOrderId(null); }}
                  className="w-full bg-gray-700 text-white font-bold py-3 px-4 rounded-md transition-colors hover:bg-gray-600"
                >
                  Enviar Outra Ideia
              </button>
          </div>
        </div>
      );
    }
    
    if (emptyCartView === 'form') {
        return <DemandForm setDemandFormStatus={setDemandFormStatus} onBackToOptions={() => setEmptyCartView('options')} />;
    }

    return (
        <div className="flex flex-col h-full p-6 text-center justify-center">
            <h3 className="text-2xl font-bold text-white mb-8">Como você quer começar?</h3>
            <div className="space-y-6">
                <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-left hover:border-blue-500 transition-colors duration-300">
                    <div className="flex items-center mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                        <h4 className="text-xl font-bold text-white">Nossos Serviços</h4>
                    </div>
                    <p className="text-gray-400 mb-4 text-sm">Ideal para quem busca soluções com escopo e preço definidos.</p>
                    <button 
                        onClick={() => {
                            toggleCart();
                            document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full bg-gray-800 text-white font-semibold py-2 px-4 rounded-md hover:bg-gray-700 transition-colors"
                    >
                        Ver Pacotes de Serviços
                    </button>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-left hover:border-purple-500 transition-colors duration-300">
                    <div className="flex items-center mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-500 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>
                        <h4 className="text-xl font-bold text-white">Sua Ideia</h4>
                    </div>
                    <p className="text-gray-400 mb-4 text-sm">Perfeito para projetos únicos que precisam de uma proposta customizada.</p>
                    <button 
                        onClick={() => setEmptyCartView('form')}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-2 px-4 rounded-md hover:from-blue-700 hover:to-purple-700 transition-all"
                    >
                        Descrever meu Projeto
                    </button>
                </div>
            </div>
        </div>
    );
  };

  const renderPaymentView = () => (
    <form onSubmit={handlePaymentSubmit} className="flex flex-col h-full">
      <div className="flex-grow p-6 overflow-y-auto no-scrollbar">
        <button type="button" onClick={() => setView('summary')} className="flex items-center text-sm text-gray-400 hover:text-white mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          Voltar para o resumo
        </button>
        
        <h3 className="text-xl font-bold text-white mb-4">Escolha a forma de pagamento</h3>
        <div className="flex gap-2 mb-6">
          <button type="button" onClick={() => setPaymentMethod('pix')} className={`flex-1 p-3 rounded-md text-sm font-semibold transition-colors ${paymentMethod === 'pix' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>PIX</button>
          <button type="button" onClick={() => setPaymentMethod('card')} className={`flex-1 p-3 rounded-md text-sm font-semibold transition-colors ${paymentMethod === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>Cartão</button>
        </div>

        {paymentMethod === 'pix' && (
          <div className="text-center bg-gray-900 p-6 rounded-lg">
            <h4 className="font-bold text-white mb-2">Pague com PIX</h4>
            <p className="text-sm text-gray-400 mb-4">Aponte a câmera do seu celular para o QR Code ou use o código abaixo.</p>
            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=FrameCodeStudioPaymentPIX&bgcolor=111827&color=ffffff&qzone=1`} alt="QR Code PIX" className="mx-auto rounded-md border-4 border-white" />
            <button type="button" className="w-full mt-4 bg-gray-700 text-white font-semibold py-2 px-4 rounded-md text-sm hover:bg-gray-600">
              Copiar Código PIX
            </button>
          </div>
        )}
        
        {paymentMethod === 'card' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-300 mb-1">Número do Cartão</label>
              <input type="text" id="cardNumber" required className="w-full bg-white/5 border border-white/20 rounded-md p-2 text-white placeholder-gray-500" placeholder="0000 0000 0000 0000" />
            </div>
             <div>
              <label htmlFor="cardName" className="block text-sm font-medium text-gray-300 mb-1">Nome no Cartão</label>
              <input type="text" id="cardName" required className="w-full bg-white/5 border border-white/20 rounded-md p-2 text-white placeholder-gray-500" placeholder="Seu nome completo" />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label htmlFor="cardExpiry" className="block text-sm font-medium text-gray-300 mb-1">Validade</label>
                <input type="text" id="cardExpiry" required className="w-full bg-white/5 border border-white/20 rounded-md p-2 text-white placeholder-gray-500" placeholder="MM/AA" />
              </div>
              <div className="flex-1">
                <label htmlFor="cardCvv" className="block text-sm font-medium text-gray-300 mb-1">CVV</label>
                <input type="text" id="cardCvv" required className="w-full bg-white/5 border border-white/20 rounded-md p-2 text-white placeholder-gray-500" placeholder="123" />
              </div>
            </div>
          </div>
        )}

      </div>

      <div className="p-6 border-t border-gray-800 mt-auto flex-shrink-0">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400">Total a pagar</span>
            <span className="text-xl font-bold text-white">{totalPrice}</span>
          </div>
          <button
            type="submit"
            disabled={cartFormStatus === 'loading'}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-wait"
          >
            {cartFormStatus === 'loading' ? 'Processando...' : `Pagar ${totalPrice}`}
          </button>
        </div>
    </form>
  );

  const renderSummaryView = () => (
    <div className="flex flex-col h-full">
      <div className="flex-grow p-6 overflow-y-auto no-scrollbar">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-white">{item.title}</h4>
              <p className="text-sm text-gray-400">{item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            </div>
            <button onClick={() => removeFromCart(item.id)} type="button" className="text-gray-500 hover:text-white transition-colors" aria-label={`Remover ${item.title}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-gray-800 mt-auto flex-shrink-0">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-400">Total</span>
          <span className="text-xl font-bold text-white">{totalPrice}</span>
        </div>
        <div className="flex justify-between items-center mb-6 text-sm">
          <span className="text-gray-400">Prazo de Entrega Estimado</span>
          <span className="text-white font-medium">{maxDeliveryDays > 0 ? `${maxDeliveryDays} dias úteis` : '-'}</span>
        </div>
        <div className="mb-4">
          <h4 className="text-lg font-bold text-white mb-2">Briefing Inicial</h4>
          <p className="text-sm text-gray-400 mb-4">Para agilizar, anexe seu logo, referências ou qualquer material relevante.</p>
          <label htmlFor="cart-file-upload" className="w-full flex items-center justify-center px-4 py-3 border-2 border-white/20 border-dashed rounded-md cursor-pointer hover:border-blue-500 transition-colors">
            <svg className="w-6 h-6 text-gray-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            <span className="text-blue-500 font-medium">{cartFileNames.length > 0 ? `${cartFileNames.length} arquivo(s)` : 'Anexar Arquivos'}</span>
            <input id="cart-file-upload" name="files" type="file" className="sr-only" multiple onChange={handleCartFileChange} />
          </label>
        </div>
        <button
          type="button"
          onClick={() => setView('payment')}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors"
        >
          Ir para Pagamento
        </button>
      </div>
    </div>
  );

  const renderCartContent = () => {
    const lastOrder = orders.find(order => order.id === lastCompletedOrderId);

    if (lastCompletedOrderId && lastOrder) {
      return (
        <div className="flex flex-col h-full text-center">
          <div className="flex-grow flex flex-col items-center justify-center p-6">
             <svg className="w-16 h-16 text-green-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
             <h3 className="text-2xl font-bold text-white">Pedido Recebido!</h3>
             <p className="text-gray-400 mt-2">Acompanhe o andamento do seu projeto na sua conta.</p>
             <div className="mt-8 w-full bg-white/5 border border-white/20 divide-y divide-white/10 rounded-lg text-left">
                <div className="p-4">
                  <p className="text-sm text-gray-400">STATUS</p>
                  <p className="text-lg font-semibold text-white">{lastOrder.status}</p>
                </div>
                {lastOrder.totalAmount && lastOrder.paymentMethod && (
                  <div className="p-4">
                    <p className="text-sm text-gray-400">PAGAMENTO CONFIRMADO</p>
                    <p className="text-lg font-semibold text-white">
                      {lastOrder.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      <span className="text-base font-normal text-gray-300"> via {lastOrder.paymentMethod}</span>
                    </p>
                  </div>
                )}
                {lastOrder.estimatedDeliveryDays && (
                  <div className="p-4">
                    <p className="text-sm text-gray-400">PRAZO DE ENTREGA ESTIMADO</p>
                    <p className="text-lg font-semibold text-white">{`${lastOrder.estimatedDeliveryDays} dias úteis`}</p>
                  </div>
                )}
             </div>
          </div>
          <div className="p-6 border-t border-gray-800 space-y-4">
            <a
              href="#minha-conta"
              onClick={toggleCart}
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 hover:bg-blue-700 flex items-center justify-center"
            >
              Acompanhar meus Pedidos
            </a>
            <button
               onClick={() => { clearCart(); setLastCompletedOrderId(null); }}
               className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-md transition-colors"
            >
               Criar Novo Pedido
            </button>
          </div>
        </div>
      );
    }

    if (cartItems.length === 0) {
      return renderEmptyCart();
    }
    
    if (view === 'payment') {
      return renderPaymentView();
    }

    return renderSummaryView();
  };
  
  const getCartTitle = () => {
    const lastOrder = orders.find(order => order.id === lastCompletedOrderId);
    if (lastCompletedOrderId && lastOrder) return 'Status do Pedido';

    if (cartItems.length === 0) {
        if (emptyCartView === 'form') return 'Descreva sua Ideia';
        return 'Iniciar Projeto';
    }
    if (view === 'payment') return 'Pagamento';
    return 'Seu Pedido';
  }
  
  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleCart}
        aria-hidden="true"
      ></div>
      
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-black/50 backdrop-blur-lg border-l border-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-heading"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-800 flex-shrink-0">
            <h2 id="cart-heading" className="text-2xl font-bold text-white">
              {getCartTitle()}
            </h2>
            <button
              onClick={toggleCart}
              className="text-gray-500 hover:text-white transition-colors"
              aria-label="Fechar carrinho"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="flex-grow overflow-hidden">
            {renderCartContent()}
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
