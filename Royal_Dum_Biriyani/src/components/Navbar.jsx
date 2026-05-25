import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, ChevronDown, Sun, Moon, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const { t, lang, setLang, setIsCartOpen, cart, data, theme, setTheme } = useApp();
  const [showLang, setShowLang] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', link: '#home' },
    { key: 'menu', link: '#menu' },
    { key: 'about', link: '#about' },
    { key: 'gallery', link: '#gallery' },
    { key: 'contact', link: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-[100] bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-[#E6D5B8]/30 dark:border-zinc-800 px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* LOGO SECTION WITH ICON */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          {/* THE BRAND ICON (Crown 👑) */}
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-[#B47B25]/10 rounded-full border border-[#B47B25]/20 group-hover:scale-110 transition-transform duration-300">
             <span className="text-2xl md:text-3xl drop-shadow-sm">{data.brand.logo}</span>
          </div>
          
          <div className="flex flex-col leading-none">
            <span className="font-serif font-black text-2xl md:text-3xl uppercase tracking-tighter text-[#2A1A0A] dark:text-white transition-colors">
              {data.brand.name[lang]}
            </span>
            <span className="text-[9px] md:text-[10px] text-[#B47B25] font-black tracking-[0.35em] uppercase mt-0.5">
              {data.brand.subName[lang]}
            </span>
          </div>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 lg:gap-10 items-center font-bold text-[11px] uppercase tracking-widest">
          {navItems.map(item => (
            <a 
              key={item.key} 
              href={item.link} 
              className="hover:text-[#B47B25] text-[#2A1A0A]/70 dark:text-zinc-400 dark:hover:text-[#B47B25] transition-colors relative group"
            >
              {t(item.key)}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B47B25] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          {/* DARK MODE TOGGLE */}
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full bg-[#FDF8F1] dark:bg-zinc-900 text-[#B47B25] border border-[#E6D5B8] dark:border-zinc-700 hover:scale-110 transition-all shadow-sm"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* LANGUAGE SWITCHER */}
          <div className="relative">
            <button
              onClick={() => setShowLang(!showLang)}
              className="bg-[#FDF8F1] dark:bg-zinc-800 px-3 py-1.5 rounded-xl border border-[#E6D5B8] dark:border-zinc-700 flex items-center gap-2 uppercase text-[#B47B25] font-black shadow-sm"
            >
              {lang} <ChevronDown size={12} className={`transition-transform duration-300 ${showLang ? 'rotate-180' : ''}`} />
            </button>
            {showLang && (
              <div className="absolute top-full right-0 mt-3 bg-white dark:bg-zinc-900 shadow-2xl rounded-2xl border border-[#E6D5B8]/30 dark:border-zinc-800 p-2 flex flex-col min-w-[130px] animate-in fade-in slide-in-from-top-2">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'bn', label: 'বাংলা' }
                ].map(l => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setShowLang(false); }}
                    className={`px-4 py-2.5 rounded-xl text-left transition-all font-bold uppercase text-[10px] ${
                      lang === l.code ? 'bg-[#B47B25] text-white shadow-md' : 'hover:bg-[#FDF8F1] dark:hover:bg-zinc-800 text-[#2A1A0A] dark:text-zinc-300'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* CART ICON */}
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-2.5 bg-[#B47B25]/5 rounded-full text-[#B47B25] hover:bg-[#B47B25] hover:text-white transition-all shadow-sm"
          >
            <ShoppingBag size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#2A1A0A] dark:bg-white dark:text-black text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-zinc-900 font-black">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden flex items-center gap-4">
           <button 
             onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
             className="p-2 text-[#B47B25] bg-[#B47B25]/10 rounded-full"
           >
             {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
           </button>
           <button className="text-[#2A1A0A] dark:text-white p-1" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
             {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
           </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-zinc-950 border-b border-[#E6D5B8]/30 dark:border-zinc-800 p-6 flex flex-col gap-5 shadow-2xl animate-in slide-in-from-top-5">
           {navItems.map(item => (
            <a 
              key={item.key} 
              href={item.link} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xl font-serif font-black text-[#2A1A0A] dark:text-white uppercase"
            >
              {t(item.key)}
            </a>
          ))}
          <div className="flex gap-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
             {['en', 'hi', 'bn'].map(l => (
               <button key={l} onClick={() => setLang(l)} className={`uppercase font-black text-sm px-4 py-2 rounded-lg ${lang === l ? 'bg-[#B47B25] text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'}`}>
                 {l}
               </button>
             ))}
          </div>
        </div>
      )}
    </nav>
  );
};

