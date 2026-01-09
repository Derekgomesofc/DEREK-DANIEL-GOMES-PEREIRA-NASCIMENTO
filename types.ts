
// FIX: Import React to resolve the 'Cannot find namespace "React"' error.
import type React from 'react';

export interface PortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  description: string;
  servicesInvolved: string[];
  galleryImages: string[];
}

export interface Service {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  price: number;
  deliveryTimeDays: number;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export type PaymentMethod = 'PIX' | 'Cartão';
export type OrderStatus = 'Em Análise' | 'Aprovado' | 'Em Progresso' | 'Concluído' | 'Cancelado';

export interface Order {
  id: string;
  userId: string;
  type: 'custom' | 'service';
  customer: {
    name: string;
    email: string;
    whatsapp?: string;
  };
  idea?: string;
  servicesInvolved: string[];
  items: { title: string; price: number }[];
  totalAmount: number;
  status: OrderStatus;
  timestamp: number;
  paymentMethod?: PaymentMethod;
  estimatedDeliveryDays?: number;
}
