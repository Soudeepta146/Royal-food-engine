import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { useApp } from '../context/AppContext';

const galleryImages = [
  "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80", // Biryani
  "https://images.unsplash.com/photo-1603894584134-f139f48256bd?auto=format&fit=crop&w=1200&q=80", // Curry
  "https://images.unsplash.com/photo-1599487488170-d11ec9c175f0?auto=format&fit=crop&w=1200&q=80", // Tandoori
  "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=1200&q=80", // Platter
  "https://images.unsplash.com/photo-1626132647523-66f5bf380ee2?auto=format&fit=crop&w=1200&q=80", // Dessert
  "https://images.unsplash.com/photo-1571167762764-5f5b8f0f3c84?auto=format&fit=crop&w=1200&q=80"  // Ambience
];

export const Gallery = () => {
  const {t, data } = useApp();

  // Dynamically get the first 6 images from the menu for the gallery
  const galleryImages = data.menu.slice(0, 6).map(item => item.image);

  return (
    <section id="gallery" className="py-24 px-10 bg-white">
        <SectionTitle title={t('gallery_title')} subtitle={t('gallery_sub')} />
      {/* <SectionTitle title="The Royal Gallery" subtitle="Visual Feast" /> */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6">
        {galleryImages.map((img, i) => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 1.05 }}
            className="overflow-hidden rounded-3xl h-72 border border-[#E6D5B8] bg-gray-100"
          >
            <img 
              src={img} 
              className="w-full h-full object-cover" 
              alt="Food item" 
              // Fallback image if Unsplash fails
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800"; }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

