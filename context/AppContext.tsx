import React, { createContext, useContext, useState, useCallback } from 'react';

interface CartItem {
  id: string;
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  selectedModifiers: Array<{ groupId: string; groupName: string; modifierId: string; modifierName: string; price: number }>;
  specialInstructions?: string;
  image?: string;
}

interface AppState {
  isLoggedIn: boolean;
  user: any;
  cart: CartItem[];
  selectedRestaurant: any;
  activeOrders: any[];
}

interface AppContextType extends AppState {
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  selectRestaurant: (restaurant: any) => void;
  cartTotal: number;
  cartCount: number;
  placeOrder: (orderData: any) => string;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const [activeOrders, setActiveOrders] = useState<any[]>([]);

  const login = useCallback((email: string, password: string) => {
    // Static auth
    if (email && password.length >= 3) {
      setIsLoggedIn(true);
      setUser({
        id: 'user-1',
        name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        email,
        avatar: email.substring(0, 2).toUpperCase(),
        loyaltyPoints: 1240,
      });
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUser(null);
    setCart([]);
    setSelectedRestaurant(null);
  }, []);

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => {
      // Check if same item with same modifiers exists
      const existingIdx = prev.findIndex(i =>
        i.itemId === item.itemId &&
        JSON.stringify(i.selectedModifiers) === JSON.stringify(item.selectedModifiers)
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = { ...updated[existingIdx], quantity: updated[existingIdx].quantity + item.quantity };
        return updated;
      }
      return [...prev, item];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(i => i.id !== id));
    } else {
      setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
    }
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const selectRestaurant = useCallback((restaurant: any) => {
    setSelectedRestaurant(restaurant);
    setCart([]); // Clear cart when switching restaurants
  }, []);

  const placeOrder = useCallback((orderData: any) => {
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      ...orderData,
      status: 'confirmed',
      placedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      statusHistory: [
        { status: 'placed', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), done: true },
        { status: 'confirmed', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), done: true },
        { status: 'preparing', time: '', done: false },
        { status: 'ready', time: '', done: false },
        { status: 'delivered', time: '', done: false },
      ],
    };
    setActiveOrders(prev => [newOrder, ...prev]);
    setCart([]);
    return orderId;
  }, []);

  const cartTotal = cart.reduce((sum, item) => {
    const modTotal = item.selectedModifiers.reduce((s, m) => s + m.price, 0);
    return sum + (item.price + modTotal) * item.quantity;
  }, 0);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      isLoggedIn, user, cart, selectedRestaurant, activeOrders,
      login, logout, addToCart, removeFromCart, updateQuantity, clearCart,
      selectRestaurant, cartTotal, cartCount, placeOrder,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
