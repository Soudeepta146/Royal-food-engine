import { motion } from 'framer-motion';

export const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center justify-center gap-4 mb-4"
      >
        <div className="flex items-center justify-center gap-4 mb-4"></div>
        <div className="h-[1px] w-12 bg-royal-gold/40"></div>
        <span className="text-[#B47B25] font-bold tracking-[0.3em] uppercase text-sm">{subtitle}</span>
        <div className="h-[1px] w-12 bg-[#B47B25]/40"></div>
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-6xl font-serif font-black text-[#2A1A0A] dark:text-white transition-colors"
        >
        {title}
      </motion.h2>
    </div>
  );
};