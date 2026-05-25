import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export const BannerCTA = () => {
  // 1. Destructure 't' and 'setIsCartOpen' from context
  const { t, setIsCartOpen } = useApp();

  return (
    <section className="px-6 md:px-10 py-10 max-w-7xl mx-auto">
        <div className="bg-[#1C160E] dark:bg-zinc-900/50 rounded-[40px] border border-white/5 dark:border-[#B47B25]/20 overflow-hidden relative flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-16 shadow-2xl">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full border-[1px] border-[#B47B25]/20 scale-150 rounded-full"></div>
        </div>

        <div className="md:w-1/2 z-10 text-center md:text-left mb-10 md:mb-0">
          {/* 2. WRAP THE TEXT IN THE t() FUNCTION */}
          <h2 className="text-white text-4xl md:text-5xl font-serif font-black mb-4 leading-tight uppercase tracking-tight">
            {t('banner_title')}
          </h2>
          
          <p className="text-[#E6D5B8]/60 mb-10 text-lg">
            {t('banner_desc')}
          </p>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="bg-[#B47B25] text-white px-10 py-4 rounded-xl font-black hover:bg-[#8C5E1B] transition-all uppercase tracking-[0.2em] text-sm shadow-xl active:scale-95"
          >
            {t('order_now')}
          </button>
        </div>

        <div className="md:w-1/2 flex justify-center z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Soft glow behind the circle image */}
            <div className="absolute inset-0 bg-[#B47B25]/20 blur-3xl rounded-full"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600" 
              alt="Biryani Plate"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-8 border-white/5 shadow-2xl relative z-10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};






