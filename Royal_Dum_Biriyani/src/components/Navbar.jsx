import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, ChevronDown } from 'lucide-react';

export const Navbar = () => {
  const { t, lang, setLang, setIsCartOpen, cart, data } = useApp();
  const [showLang, setShowLang] = useState(false);

  const navItems = [
    { key: 'home', link: '#home' },
    { key: 'menu', link: '#menu' },
    { key: 'about', link: '#about' },
    { key: 'gallery', link: '#gallery' },
    { key: 'contact', link: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-[100] bg-white/80 backdrop-blur-md border-b border-[#E6D5B8]/30 px-6 py-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* LOGO */}
        <div className="flex flex-col leading-none">
          <span className="font-serif font-black text-3xl md:text-4xl uppercase tracking-tight text-[#2A1A0A]">
            {data.brand.name[lang]}
          </span>

          <span className="text-[11px] md:text-sm text-[#B47B25] font-black tracking-[0.35em] uppercase mt-1">
            {data.brand.subName[lang]}
          </span>
        </div>

        {/* NAV ITEMS */}
        <div className="hidden md:flex gap-10 items-center font-bold text-[12px] uppercase tracking-[0.25em]">
          {navItems.map(item => (
            <a
              key={item.key}
              href={item.link}
              className="hover:text-[#B47B25] transition-all duration-300 text-[#2A1A0A]/70 hover:scale-105"
            >
              {t(item.key)}
            </a>
          ))}

          {/* LANGUAGE */}
          <div className="relative">
            <button
              onClick={() => setShowLang(!showLang)}
              className="bg-[#FDF8F1] px-4 py-2 rounded-xl border border-[#E6D5B8] flex items-center gap-2 uppercase text-[#B47B25] font-black shadow-sm"
            >
              {lang}
              <ChevronDown size={14} />
            </button>

            {showLang && (
              <div className="absolute top-full right-0 mt-3 bg-white shadow-2xl rounded-2xl border border-[#E6D5B8]/30 p-2 flex flex-col gap-1 min-w-[130px]">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'bn', label: 'বাংলা' }
                ].map(l => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setShowLang(false);
                    }}
                    className={`px-4 py-3 rounded-xl text-left transition-all font-bold ${
                      lang === l.code
                        ? 'bg-[#B47B25] text-white'
                        : 'hover:bg-[#FDF8F1] text-[#2A1A0A]'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* CART */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-[#2A1A0A]"
          >
            <ShoppingBag size={24} />

            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#B47B25] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};



