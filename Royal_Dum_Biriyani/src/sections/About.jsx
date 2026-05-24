import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export const About = () => {
  const { t } = useApp();

  return (
    <section id="about" className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-16">
        {/* Left Side: Images */}
        <div className="md:w-1/2 relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#B47B25]"></div>
          <img 
            src="https://images.unsplash.com/photo-1577308856961-8e9ec50d0c67?q=80&w=800" 
            alt="Chef" 
            className="rounded-2xl shadow-2xl relative z-10 w-full object-cover h-[500px]"
          />
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="absolute -bottom-6 -right-6 bg-white p-6 shadow-xl rounded-xl z-20 border border-[#E6D5B8]"
          >
            <p className="text-4xl font-serif font-bold text-[#B47B25]">25+</p>
            <p className="text-[10px] uppercase tracking-widest font-black text-[#2A1A0A]">
              {t('feat_3_desc')}
            </p>
          </motion.div>
        </div>

        {/* Right Side: Text */}
        <div className="md:w-1/2">
          <h4 className="text-[#B47B25] font-bold tracking-[0.2em] mb-4 uppercase text-sm">
            {t('about_sub')}
          </h4>
          <h2 className="text-5xl font-serif font-black mb-6 leading-tight text-[#2A1A0A]">
            {t('about_title')}
          </h2>
          <p className="text-[#2A1A0A]/70 mb-10 leading-relaxed text-lg">
            {t('about_desc')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div>
              <h5 className="font-serif font-bold text-xl mb-2 text-[#2A1A0A]">{t('recipe_title')}</h5>
              <p className="text-sm text-[#2A1A0A]/50">{t('recipe_desc')}</p>
            </div>
            <div>
              <h5 className="font-serif font-bold text-xl mb-2 text-[#2A1A0A]">{t('slow_title')}</h5>
              <p className="text-sm text-[#2A1A0A]/50">{t('slow_desc')}</p>
            </div>
          </div>
          
          <button className="btn-outline border-[#B47B25] text-[#B47B25] hover:bg-[#B47B25] hover:text-white px-10 py-4 font-bold rounded-md transition-all">
            {t('learn_more')}
          </button>
        </div>
      </div>
    </section>
  );
};





