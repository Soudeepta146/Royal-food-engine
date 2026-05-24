// import React, { createContext, useContext, useState, useEffect } from 'react';
// import biryaniData from '../data/biryani.json';
// import storeData from '../data/pizza.json';
// import translations from '../data/translations.json';
// import toast from 'react-hot-toast';

// const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   // SWITCH HERE: Change 'storeData' to 'biryaniData' to swap businesses
//   const [data, setData] = useState(storeData); 
  
//   const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
//   const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
//   const [cart, setCart] = useState([]);
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   // DYNAMIC THEME INJECTION
//   useEffect(() => {
//     const root = document.documentElement;
//     if (data?.brand?.colors) {
//       root.style.setProperty('--primary', data.brand.colors.primary);
//       root.style.setProperty('--secondary', data.brand.colors.bg);
//     }
//   }, [data]);

//   const t = (key) => {
//     if (!key) return "";
//     const safeKey = key.toLowerCase().trim();
//     return translations[lang]?.[safeKey] || translations[lang]?.[key] || key;
//   };

//   const addToCart = (product) => {
//     toast.dismiss();
//     setCart((prev) => {
//       const exists = prev.find((i) => i.id === product.id);
//       if (exists) {
//         toast.success(`Updated ${product.name[lang]}`);
//         return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
//       }
//       toast.success(`${product.name[lang]} added to cart`);
//       return [...prev, { ...product, qty: 1 }];
//     });
//     setIsCartOpen(true);
//   };

//   return (
//     <AppContext.Provider value={{ 
//       data, setData, lang, setLang, theme, setTheme, t, 
//       cart, setCart, addToCart, isCartOpen, setIsCartOpen 
//     }}>
//       {children}
//     </AppContext.Provider>
//   );
// };

// export const useApp = () => useContext(AppContext);











import React, { createContext, useContext, useState, useEffect } from 'react';
import biryaniData from '../data/biryani.json';
import translations from '../data/translations.json';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(biryaniData);
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

//   const t = (key) => translations[lang]?.[key] || key;
const t = (key) => {
  if (!key) return "";
  // Convert key to lowercase to ensure it matches the JSON keys above
  const safeKey = key.toLowerCase().trim(); 
  
  return translations[lang]?.[safeKey] || translations[lang]?.[key] || key;
};

  return (
    <AppContext.Provider value={{ 
      data, lang, setLang, theme, setTheme, t, 
      cart, setCart, isCartOpen, setIsCartOpen 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);



