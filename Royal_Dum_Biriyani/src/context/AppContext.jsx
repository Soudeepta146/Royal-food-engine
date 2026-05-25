import React, { createContext, useContext, useState, useEffect } from 'react';
import biryaniData from '../data/biryani.json';
import translations from '../data/translations.json';
import toast from 'react-hot-toast';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(biryaniData);
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Translation Helper
  const t = (key) => {
    if (!key) return "";
    const safeKey = key.toLowerCase().trim(); 
    return translations[lang]?.[safeKey] || translations[lang]?.[key] || key;
  };

  // Theme & Dynamic Branding Effect
  useEffect(() => {
    const root = document.documentElement;
    
    // 1. Handle Dark Mode Class
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // 2. Persist Theme
    localStorage.setItem('theme', theme);

    // 3. Inject Dynamic Colors from JSON
    if (data?.brand?.colors) {
      root.style.setProperty('--primary', data.brand.colors.primary);
      root.style.setProperty('--secondary', data.brand.colors.bg);
    }
  }, [theme, data]);

  const addToCart = (product) => {
    toast.dismiss();
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  return (
    <AppContext.Provider value={{ 
      data, setData, lang, setLang, theme, setTheme, t, 
      cart, setCart, addToCart, isCartOpen, setIsCartOpen 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);


