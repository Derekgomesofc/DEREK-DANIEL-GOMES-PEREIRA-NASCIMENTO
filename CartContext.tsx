
import React, { createContext, useState, useEffect, useMemo, useContext, type ReactNode } from 'react';
import type { Service, Order, OrderStatus, PaymentMethod } from './types';

interface CartContextType {
  isCartOpen: boolean;
  toggleCart: () => void;
  cartItems: Service[];
  addToCart: (item: Service) => void;
  removeFromCart: (itemId: number) => void;
  clearCart: () => void;
  orders: Order[];
  addCustomOrder: (orderData: Omit<Order, 'id' | 'status' | 'timestamp' | 'type' | 'items' | 'totalAmount' | 'paymentMethod' | 'estimatedDeliveryDays'>, total: number, paymentMethod: PaymentMethod) => string;
  startServiceOrder: (userId: string, paymentMethod: PaymentMethod) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrdersByUserId: (userId: string) => Order[];
  lastCompletedOrderId: string | null;
  setLastCompletedOrderId: (orderId: string | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const ORDERS_STORAGE_KEY = 'framecode_orders';

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<Service[]>([]);
  const [lastCompletedOrderId, setLastCompletedOrderId] = useState<string | null>(null);

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const storedOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      return storedOrders ? JSON.parse(storedOrders) : [];
    } catch (error) {
      console.error('Failed to parse orders from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error('Failed to save orders to localStorage', error);
    }
  }, [orders]);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const addToCart = (item: Service) => {
    setCartItems((prevItems) => {
      if (prevItems.find((i) => i.id === item.id)) {
        return prevItems; // Prevent duplicates
      }
      return [...prevItems, item];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };
  
  const clearCart = () => {
    setCartItems([]);
  };

  const addCustomOrder = (orderData: Omit<Order, 'id' | 'status' | 'timestamp' | 'type' | 'items' | 'totalAmount' | 'paymentMethod' | 'estimatedDeliveryDays'>, total: number, paymentMethod: PaymentMethod): string => {
    const newOrder: Order = {
      ...orderData,
      id: crypto.randomUUID(),
      type: 'custom',
      items: [{ title: 'Análise de Projeto Personalizado', price: total }],
      totalAmount: total,
      status: 'Em Análise',
      timestamp: Date.now(),
      paymentMethod: paymentMethod,
    };
    setOrders(prev => [newOrder, ...prev]);
    setLastCompletedOrderId(newOrder.id);
    return newOrder.id;
  };

  const startServiceOrder = (userId: string, paymentMethod: PaymentMethod): string => {
      if (cartItems.length === 0) return '';
      const totalAmount = cartItems.reduce((total, item) => total + item.price, 0);
      const maxDeliveryDays = cartItems.reduce((max, item) => Math.max(max, item.deliveryTimeDays), 0);
      const newOrder: Order = {
          id: crypto.randomUUID(),
          userId,
          type: 'service',
          customer: { name: '', email: '' }, // User data will be pulled from AuthContext on the account page
          items: cartItems.map(item => ({ title: item.title, price: item.price })),
          servicesInvolved: cartItems.map(item => item.title),
          totalAmount,
          status: 'Aprovado',
          timestamp: Date.now(),
          paymentMethod,
          estimatedDeliveryDays: maxDeliveryDays,
      };
      setOrders(prev => [newOrder, ...prev]);
      setLastCompletedOrderId(newOrder.id);
      clearCart();
      return newOrder.id;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const getOrdersByUserId = (userId: string) => {
    return orders.filter(order => order.userId === userId).sort((a, b) => b.timestamp - a.timestamp);
  };
  
  const value = useMemo(() => ({
    isCartOpen,
    toggleCart,
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    orders,
    addCustomOrder,
    startServiceOrder,
    updateOrderStatus,
    getOrdersByUserId,
    lastCompletedOrderId,
    setLastCompletedOrderId,
  }), [isCartOpen, cartItems, orders, lastCompletedOrderId]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
