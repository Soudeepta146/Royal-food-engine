import React, { useState } from 'react';
import { Settings, X, Sun, Moon, Languages } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export const SettingsPanel = () => {
  const [open, setOpen] = useState(false);
  const { theme, setTheme, lang, setLang } = useApp();

  return (
    <div className="fixed left-6 bottom-6 z-[200]">
      <button 
        onClick={() => setOpen(!open)}
        className="bg-royal-dark text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        {open ? <X size={24}/> : <Settings size={24} className="animate-spin-slow" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            className="absolute bottom-20 left-0 bg-white p-6 rounded-[30px] w-64 shadow-2xl border border-royal-accent"
          >
            <div className="mb-6">
              <h4 className="text-xs uppercase font-black text-royal-gold tracking-widest mb-4 flex items-center gap-2">
                <Sun size={14}/> Appearance
              </h4>
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-royal-bg font-bold text-sm"
              >
                <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'} </span>
                {theme === 'dark' ? <Moon size={18}/> : <Sun size={18}/>}
              </button>
            </div>

            <div>
              <h4 className="text-xs uppercase font-black text-royal-gold tracking-widest mb-4 flex items-center gap-2">
                <Languages size={14}/> Language
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: 'en', label: 'English' },
                  { id: 'hi', label: 'हिन्दी' },
                  { id: 'bn', label: 'বাংলা' }
                ].map(l => (
                <button 
                key={l.id}
                onClick={() => {
                    console.log("Changing language to:", l.id); // Add this to debug
                    setLang(l.id); 
                    setOpen(false); 
                }}
                className={`p-3 rounded-xl text-sm font-bold transition-all flex justify-between items-center ${
                    lang === l.id ? 'bg-[#B47B25] text-white' : 'bg-gray-100 text-[#2A1A0A]'}`}>
                        {l.label}
                </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


