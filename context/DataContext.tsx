import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ServicePackage, Testimonial, CartItem } from '../types';
import { PRODUCTS as INITIAL_PRODUCTS, SERVICES as INITIAL_SERVICES, TESTIMONIALS as INITIAL_TESTIMONIALS } from '../constants';

interface DataContextType {
  products: Product[];
  services: ServicePackage[];
  testimonials: Testimonial[];
  cart: CartItem[];
  
  // Product Actions
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  
  // Service Actions
  addService: (service: ServicePackage) => void;
  updateService: (service: ServicePackage) => void;
  deleteService: (id: string) => void;

  // Cart Actions
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;

  // Auth Actions
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize from LocalStorage or Constants
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('jovico_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [services, setServices] = useState<ServicePackage[]>(() => {
    const saved = localStorage.getItem('jovico_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('jovico_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('jovico_auth') === 'true';
  });

  // Persist Data
  useEffect(() => { localStorage.setItem('jovico_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('jovico_services', JSON.stringify(services)); }, [services]);
  useEffect(() => { localStorage.setItem('jovico_cart', JSON.stringify(cart)); }, [cart]);

  // --- Product Logic ---
  const addProduct = (product: Product) => {
    setProducts([...products, product]);
  };
  const updateProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };
  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // --- Service Logic ---
  const addService = (service: ServicePackage) => {
    setServices([...services, service]);
  };
  const updateService = (updatedService: ServicePackage) => {
    setServices(services.map(s => s.id === updatedService.id ? updatedService : s));
  };
  const deleteService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  // --- Cart Logic ---
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // --- Auth Logic ---
  const login = (password: string) => {
    if (password === 'admin123' || password === 'jovico2025') {
      setIsAuthenticated(true);
      localStorage.setItem('jovico_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('jovico_auth');
  };

  return (
    <DataContext.Provider value={{
      products,
      services,
      testimonials,
      cart,
      addProduct,
      updateProduct,
      deleteProduct,
      addService,
      updateService,
      deleteService,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      getCartTotal,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};