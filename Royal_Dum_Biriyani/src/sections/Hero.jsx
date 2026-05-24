import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import biryaniHero from '../assets/biryani.png';

export const Hero = () => {
  const { data, lang, setIsCartOpen, t } = useApp();

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section
      id="home"
      className="relative px-6 md:px-10 pt-40 pb-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center min-h-screen gap-16"
    >
      {/* LEFT */}
      <div className="w-full md:w-1/2 z-10 text-center md:text-left">

        {/* BADGE */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#B47B25] font-black tracking-[0.55em] mb-6 uppercase text-lg md:text-2xl"
          // className="text-[#B47B25] font-black tracking-[0.55em] mb-6 uppercase text-sm md:text-lg"
        >
          {data.hero.badge[lang]}
        </motion.p>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          // className="text-5xl md:text-8xl lg:text-7xl font-serif font-black mb-8 leading-[0.9] text-[#2A1A0A] uppercase"
          className="text-5xl md:text-5xl lg:text-8xl font-serif font-black mb-8 leading-[0.9] text-[#2A1A0A] uppercase"
        >
          {data.hero.title[lang]}
        </motion.h1>

        {/* DESCRIPTION */}
        <p className="text-xl text-[#2A1A0A]/70 mb-12 max-w-xl mx-auto md:mx-0 leading-relaxed">
          {data.hero.description[lang]}
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center md:justify-start">
          <button
            onClick={scrollToMenu}
            className="btn-gold px-12 py-5 shadow-2xl shadow-amber-900/20 text-lg"
          >
            {t('explore')}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="btn-outline px-12 py-5 bg-white/40 backdrop-blur-md text-lg"
          >
            {t('order_now')}
          </button>
        </div>

        {/* WATCH STORY */}
        <button
          onClick={() => window.open('https://www.youtube.com', '_blank')}
          className="mt-14 flex items-center gap-5 font-bold group mx-auto md:mx-0 transition-all hover:text-[#B47B25]"
        >
          <span className="p-5 rounded-full border-2 border-[#B47B25] text-[#B47B25] group-hover:bg-[#B47B25] group-hover:text-white transition-all shadow-xl">
            <Play size={22} fill="currentColor" />
          </span>

          <span className="uppercase tracking-[0.25em] text-sm text-[#2A1A0A] font-black">
            {data.hero.videoCta[lang]}
          </span>
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="w-full md:w-1/2 flex justify-center relative pt-10 md:pt-0">

        {/* GLOW */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#B47B25]/10 blur-[120px] rounded-full"></div>

        <motion.div
          animate={{
            y: [0, -18, 0],
            rotate: [0, 1, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="relative z-10"
        >
          <img
            src={biryaniHero}
            alt="Royal Biryani"
            className="w-full max-w-[720px] object-contain drop-shadow-[0_70px_70px_rgba(0,0,0,0.35)]"
            style={{
              maskImage:
                'radial-gradient(circle, black 68%, transparent 95%)',
              WebkitMaskImage:
                'radial-gradient(circle, black 68%, transparent 95%)'
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};


