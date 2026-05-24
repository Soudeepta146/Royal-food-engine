import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SectionTitle } from '../components/SectionTitle';
import { FoodCard } from '../components/FoodCard';
import { motion, AnimatePresence } from 'framer-motion';

export const Menu = () => {
  const { data, t } = useApp();
  const [activeCategory, setActiveCategory] = useState("BIRYANI");

  const filteredMenu = data.menu.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-6 md:px-10 bg-[#FDF8F1]">
      <SectionTitle title={t('menu_title')} subtitle={t('menu_sub')} />
      
      {/* Dynamic Category Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {data.categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-8 py-3 rounded-full font-bold transition-all border text-xs tracking-widest ${
              activeCategory === cat 
              ? 'bg-[#B47B25] text-white border-[#B47B25] shadow-lg scale-105' 
              : 'bg-white text-[#2A1A0A]/40 border-[#E6D5B8] hover:border-[#B47B25]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid with Page Transitions */}
      <motion.div layout className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <AnimatePresence> {/* Removed mode="popLayout" to fix warning */}
            {filteredMenu.map((item) => (
                <FoodCard key={item.id} item={item} />
                ))}
        </AnimatePresence>
    </motion.div>
      {/* <motion.div layout className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <AnimatePresence mode='wait'>
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </AnimatePresence>
      </motion.div> */}
    </section>
  );
};





