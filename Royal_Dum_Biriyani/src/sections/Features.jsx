import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

export const Features = () => {
  const { data, t } = useApp();
  
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 border-y border-[#E6D5B8]/30 mb-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {data.features.map((f, index) => {
          // Dynamically get the icon component based on the name in JSON
          const IconComponent = Icons[f.icon] || Icons.Utensils;

          const titleKey = `feat_${index + 1}_title`;
          const descKey = `feat_${index + 1}_desc`;
          
          return (
            <motion.div 
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-5 p-4 rounded-2xl bg-[#B47B25]/5 text-[#B47B25] group-hover:bg-[#B47B25] group-hover:text-white transition-all duration-500 shadow-sm border border-[#B47B25]/10">
                <IconComponent size={28} strokeWidth={1.5} />
              </div>
              
              {/* Dynamic Translation: feat_1_title, feat_2_title, etc. */}
              <h4 className="font-serif font-bold text-lg text-[#2A1A0A] mb-1">
                {t(`feat_${index + 1}_title`)}
              </h4>
              
              {/* Dynamic Translation: feat_1_desc, feat_2_desc, etc. */}
              <p className="text-xs md:text-sm text-[#2A1A0A]/50 uppercase tracking-widest font-medium">
                {t(`feat_${index + 1}_desc`)}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};



