import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export const Stats = () => {
  const { data, t } = useApp();
  
  return (
    <section className="py-20 bg-royal-dark text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
        {data.stats?.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <h3 className="text-5xl md:text-5xl font-serif font-black text-[#B47B25] mb-2">
                {idx === 0 && "100%"}
                {idx === 1 && "Fresh"}
                {idx === 2 && "25+"}
                {idx === 3 && "Fast"}
            </h3>
            <p className="text-[#E6D5B8]/60 uppercase tracking-widest text-[10px] font-bold">
               {t(`feat_${idx + 1}_title`)}
            </p>
          </motion.div>
        ))}
      </div>
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstripe.png')]"></div>
    </section>
  );
};