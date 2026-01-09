
import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import type { PaymentMethod } from './types';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const DEMAND_SERVICES = [
  { id: 'logos', title: 'Logos' },
  { id: 'motion', title: 'Motion' },
  { id: 'video_editing', title: 'Edição de Vídeo' },
  { id: 'event_art', title: 'Arte para Eventos' },
  { id: 'social_feed', title: 'Artes para Redes Sociais (Feed)' },
  { id: 'social_story', title: 'Artes para Redes Sociais (Story)' },
];

// Fee for custom project analysis
const ANALYSIS_FEE = 25.00;

interface DemandFormProps {
    setDemandFormStatus: (status: FormStatus) => void;
    onBackToOptions?: () => void;
}

const DemandForm: React.FC<DemandFormProps> = ({ setDemandFormStatus, onBackToOptions }) => {
    const { addCustomOrder } = useCart();
    const { currentUser, openAuthModal } = useAuth();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [logoFileNames, setLogoFileNames] = useState<string[]>([]);
    const [photoFileNames, setPhotoFileNames] = useState<string[]>([]);
    const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');

    const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));
    
    const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
          const files = Array.from(e.target.files);
          setLogoFileNames(files.map((file: File) => file.name));
        } else {
          setLogoFileNames([]);
        }
    };
    
    const handlePhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
          const files = Array.from(e.target.files);
          setPhotoFileNames(files.map((file: File) => file.name));
        } else {
          setPhotoFileNames([]);
        }
    };

    const handleDemandSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!currentUser) {
            openAuthModal();
            return;
        }
        const formData = new FormData(e.target as HTMLFormElement);
        const services = formData.getAll('services') as string[];
        
        const orderData = {
            userId: currentUser.uid,
            customer: {
                name: formData.get('name') as string,
                email: formData.get('email') as string,
                whatsapp: formData.get('whatsapp') as string,
            },
            idea: formData.get('idea') as string,
            servicesInvolved: services,
        };
    
        setIsSubmitting(true);
        setTimeout(() => {
          addCustomOrder(orderData, ANALYSIS_FEE, paymentMethod === 'pix' ? 'PIX' : 'Cartão');
          setDemandFormStatus('success');
          setIsSubmitting(false); // Reset submitting state
        }, 2000); // Simulate payment processing
    };

    const renderStepContent = () => {
        switch (step) {
            case 1:
                return (
                    <div>
                        <label htmlFor="idea" className="block text-xl font-bold text-white mb-3">
                            Qual é a sua ideia?
                        </label>
                        <p className="text-sm text-gray-400 mb-4">Comece descrevendo o que você tem em mente. Quanto mais detalhes, melhor para nossa análise.</p>
                        <textarea id="idea" name="idea" rows={8} required className="w-full bg-white/5 border border-white/20 rounded-md p-3 text-white focus:bg-white/10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-500" placeholder="Ex: Preciso de uma identidade visual completa para minha nova cafeteria. Quero algo moderno, minimalista e que transmita aconchego..."></textarea>
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-6">
                        <div>
                          <label className="block text-xl font-bold text-white mb-3">
                            Quais serviços você precisa?
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            {DEMAND_SERVICES.map(service => (
                              <div key={service.id} className="relative">
                                <input type="checkbox" id={`service-${service.id}`} name="services" value={service.title} className="hidden peer" />
                                <label htmlFor={`service-${service.id}`} className="block w-full text-center bg-white/5 border border-white/20 rounded-md p-3 text-sm cursor-pointer peer-checked:bg-gradient-to-r peer-checked:from-blue-600 peer-checked:to-purple-600 peer-checked:border-transparent transition-all">
                                  {service.title}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-xl font-bold text-white mb-3">
                            Tem anexos?
                          </label>
                          <p className="text-sm text-gray-400 mb-4">Envie logos, referências ou qualquer material que ajude a ilustrar seu projeto.</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="logo-upload" className="w-full flex items-center justify-center px-4 py-3 border border-white/20 rounded-md cursor-pointer hover:bg-white/10 transition-colors">
                                <svg className="w-5 h-5 text-gray-400 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span className="text-sm font-medium text-gray-300">{logoFileNames.length > 0 ? `${logoFileNames.length} logo(s)` : 'Enviar Logos'}</span>
                                <input id="logo-upload" name="logo" type="file" className="sr-only" multiple onChange={handleLogoFileChange} accept="image/*,.svg,.ai,.eps" />
                              </label>
                            </div>
                            <div>
                              <label htmlFor="photos-upload" className="w-full flex items-center justify-center px-4 py-3 border border-white/20 rounded-md cursor-pointer hover:bg-white/10 transition-colors">
                                 <svg className="w-5 h-5 text-gray-400 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-1a6 6 0 00-5.176-5.97m8.352 5.97l-3.176-3.176m0 0l-3.176 3.176M15 11l3.176 3.176" /></svg>
                                <span className="text-sm font-medium text-gray-300">{photoFileNames.length > 0 ? `${photoFileNames.length} foto(s)` : 'Enviar Fotos'}</span>
                                <input id="photos-upload" name="photos" type="file" className="sr-only" multiple onChange={handlePhotoFileChange} accept="image/*" />
                              </label>
                            </div>
                          </div>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xl font-bold text-white mb-3">
                                Como podemos te contatar?
                            </label>
                            <p className="text-sm text-gray-400 mb-4">Preencha seus dados de contato principal.</p>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Seu nome</label>
                            <input type="text" name="name" id="name" defaultValue={currentUser?.name} required className="w-full bg-white/5 border border-white/20 rounded-md p-2 text-white focus:bg-white/10 focus:ring-2 focus:ring-blue-500 transition placeholder-gray-500" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Seu e-mail</label>
                            <input type="email" name="email" id="email" defaultValue={currentUser?.email} required className="w-full bg-white/5 border border-white/20 rounded-md p-2 text-white focus:bg-white/10 focus:ring-2 focus:ring-blue-500 transition placeholder-gray-500" />
                        </div>
                        <div>
                            <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-300 mb-2">
                              Seu WhatsApp <span className="text-gray-500">(Opcional)</span>
                            </label>
                            <input type="tel" name="whatsapp" id="whatsapp" placeholder="(XX) XXXXX-XXXX" className="w-full bg-white/5 border border-white/20 rounded-md p-2 text-white focus:bg-white/10 focus:ring-2 focus:ring-blue-500 transition placeholder-gray-500" />
                        </div>
                    </div>
                );
             case 4:
                return (
                     <div>
                        <h3 className="text-xl font-bold text-white mb-2">Pagamento da Análise</h3>
                        <p className="text-sm text-gray-400 mb-4">Para garantir a dedicação da nossa equipe na análise da sua proposta, cobramos uma taxa simbólica que será abatida do valor final do projeto, caso aprovado.</p>
                        <div className="flex gap-2 mb-6">
                          <button type="button" onClick={() => setPaymentMethod('pix')} className={`flex-1 p-3 rounded-md text-sm font-semibold transition-colors ${paymentMethod === 'pix' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>PIX</button>
                          <button type="button" onClick={() => setPaymentMethod('card')} className={`flex-1 p-3 rounded-md text-sm font-semibold transition-colors ${paymentMethod === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>Cartão</button>
                        </div>

                        {paymentMethod === 'pix' && (
                          <div className="text-center bg-gray-900 p-6 rounded-lg">
                            <h4 className="font-bold text-white mb-2">Pague com PIX</h4>
                            <p className="text-sm text-gray-400 mb-4">Aponte a câmera do seu celular para o QR Code ou use o código abaixo.</p>
                            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=FrameCodeStudioAnalysisFee&bgcolor=111827&color=ffffff&qzone=1`} alt="QR Code PIX" className="mx-auto rounded-md border-4 border-white" />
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
                );
            default:
                return null;
        }
    }

    return (
        <form onSubmit={handleDemandSubmit} className="flex flex-col h-full">
            <div className="flex-grow p-6 overflow-y-auto no-scrollbar">
                {/* Progress Indicator */}
                <div className="mb-8">
                    <p className="text-sm font-medium text-gray-400 text-center">Passo {step} de 4</p>
                    <div className="mt-2 bg-gray-800 rounded-full h-1.5 w-full">
                        <div
                            className="bg-gradient-to-r from-blue-600 to-purple-600 h-1.5 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${((step -1) / 3) * 100}%` }}
                        ></div>
                    </div>
                </div>
                
                {renderStepContent()}
            </div>

            <div className="p-6 border-t border-gray-800 mt-auto flex-shrink-0 flex items-center gap-4">
                {step > 1 ? (
                    <button type="button" onClick={prevStep} className="text-gray-300 font-bold py-3 px-4 rounded-md transition-colors hover:bg-gray-800">
                        Voltar
                    </button>
                ) : onBackToOptions ? (
                    <button type="button" onClick={onBackToOptions} className="text-gray-300 font-bold py-3 px-4 rounded-md transition-colors hover:bg-gray-800">
                        Voltar
                    </button>
                ) : <div className="w-[88px]"></div> /* Spacer to keep layout consistent */}
                
                <div className="flex-grow">
                    {step < 3 && (
                        <button type="button" onClick={nextStep} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-md transition-all duration-300">
                            Avançar
                        </button>
                    )}
                    {step === 3 && (
                         <button type="button" onClick={nextStep} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-md transition-all duration-300">
                            Ir para Pagamento
                        </button>
                    )}
                     {step === 4 && (
                        <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 disabled:opacity-50 disabled:cursor-wait">
                            {isSubmitting ? 'Processando...' : `Pagar ${ANALYSIS_FEE.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} e Enviar`}
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
};

export default DemandForm;
