import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FoodCard = ({ item }) => {
  const { addToCart, lang } = useApp();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-zinc-900 p-4 rounded-[2.5rem] border border-[#E6D5B8] dark:border-zinc-800 hover:shadow-2xl transition-all group"
    >
      <div className="relative overflow-hidden rounded-[2rem] h-52 mb-4">
        <img 
          src={item.image} 
          alt={item.name[lang]}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => { 
            e.target.onerror = null; 
            e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800"; 
          }} 
        />
        
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star size={14} className="fill-yellow-500 text-yellow-500" />
          <span className="text-xs font-bold dark:text-white">{item.rating}</span>
        </div>

        <div className="absolute top-3 left-3">
          <div className={`w-6 h-6 border-2 flex items-center justify-center bg-white ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
            <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
          </div>
        </div>
      </div>

      <div className="px-2">
        <h3 className="text-xl font-bold text-[#2A1A0A] dark:text-white mb-1 line-clamp-1 uppercase tracking-tight transition-colors">
          {item.name[lang]}
        </h3>
        <p className="text-sm text-[#2A1A0A]/50 dark:text-zinc-400 mb-4 line-clamp-2 h-10 leading-tight">
          {item.desc[lang]}
        </p>
        
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-[10px] text-[var(--primary)] font-black uppercase tracking-widest block">Price</span>
            <span className="text-2xl font-black text-[var(--primary)]">₹{item.price}</span>
          </div>
          <button 
            onClick={() => addToCart(item)}
            style={{ backgroundColor: 'var(--primary)' }}
            className="text-white p-4 rounded-2xl shadow-lg shadow-orange-900/20 active:scale-95 transition-all hover:brightness-110"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};










// import { motion } from 'framer-motion';
// import { ShoppingCart, Star } from 'lucide-react';
// import { useApp } from '../context/AppContext';

// export const FoodCard = ({ item }) => {
//     const { addToCart, lang } = useApp(); 
//     return (
//     <motion.div 
//       layout
//       initial={{ opacity: 0, scale: 0.9 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.9 }}
//       whileHover={{ y: -10 }}
//       className="bg-white p-4 rounded-3xl border border-[#E6D5B8] hover:shadow-2xl transition-all group"
//     >
//       {/* Image Container */}
//       <div className="relative overflow-hidden rounded-2xl h-52 mb-4">
//         <img src={item.image} alt={item.name}
//         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//         // FALLBACK IMAGE LOGIC:
//         onError={(e) => { 
//             e.target.onerror = null; 
//             e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800"; 
//         }} 
//     />
      
//         <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
//           <Star size={14} className="fill-yellow-500 text-yellow-500" />
//           <span className="text-xs font-bold">{item.rating}</span>
//         </div>
//         {/* Veg/Non-Veg Indicator */}
//         <div className="absolute top-3 left-3">
//           <div className={`w-5 h-5 border-2 flex items-center justify-center bg-white ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
//             <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
//           </div>
//         </div>
//       </div>

//       {/* Details */}
//       <div className="px-2">
//         <h3 className="text-xl font-bold text-[#2A1A0A] mb-1 line-clamp-1 uppercase tracking-tight">
//           {item.name[lang]}
//         </h3>
//         <p className="text-sm text-[#2A1A0A]/50 mb-4 line-clamp-2 h-10">
//           {item.desc[lang]}
//         </p>
        
//         <div className="flex items-center justify-between mt-4">
//           <div>
//             <span className="text-xs text-[#B47B25] font-bold block uppercase tracking-widest">Price</span>
//             <span className="text-2xl font-black text-[#B47B25]">₹{item.price}</span>
//           </div>
//           <button 
//             onClick={() => addToCart(item)}
//             className="bg-[#B47B25] text-white p-4 rounded-2xl hover:bg-[#8C5E1B] shadow-lg shadow-orange-900/20 active:scale-95 transition-all"
//           >
//             <ShoppingCart size={20} />
//           </button>
//         </div>
//       </div>
//     </motion.div>
//   );
// };