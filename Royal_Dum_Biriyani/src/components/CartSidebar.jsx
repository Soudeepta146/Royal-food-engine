import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';

export const CartSidebar = () => {
  const { isCartOpen, setIsCartOpen, cart, updateQty, removeFromCart, setCart, data, lang, t } = useApp();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    toast.success(t('order_placed'), {
      icon: '👑',
      style: { borderRadius: '15px', background: '#2A1A0A', color: '#fff' },
    });
    setCart([]);
    setTimeout(() => setIsCartOpen(false), 1000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150]"
          />
          
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-zinc-950 z-[151] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-[#E6D5B8] dark:border-zinc-800 flex justify-between items-center bg-white dark:bg-zinc-900">
              <h2 className="text-2xl font-serif font-black flex items-center gap-3 text-[#2A1A0A] dark:text-white uppercase tracking-tighter">
                <ShoppingBag className="text-[var(--primary)]" /> {t('your_order')}
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full dark:text-white">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 dark:bg-zinc-950">
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-30 dark:text-white">
                  <ShoppingBag size={80} className="mx-auto mb-4" />
                  <p className="text-xl font-bold font-serif">{t('cart_empty')}</p>
                </div>
              ) : (
                cart.map(item => (
                  <motion.div layout key={item.id} className="flex gap-4 items-center bg-gray-50 dark:bg-zinc-900 p-4 rounded-2xl border border-[#E6D5B8]/30 dark:border-zinc-800">
                    <img src={item.image} className="w-16 h-16 rounded-xl object-cover shadow-sm" alt="" />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm text-[#2A1A0A] dark:text-white">{item.name[lang]}</h4>
                      <p className="text-[var(--primary)] font-black text-sm">₹{item.price}</p>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1 border border-[#E6D5B8] dark:border-zinc-700 rounded-md dark:text-white hover:bg-[var(--primary)] hover:text-white transition-all"><Minus size={12}/></button>
                        <span className="font-bold text-xs dark:text-white">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1 border border-[#E6D5B8] dark:border-zinc-700 rounded-md dark:text-white hover:bg-[var(--primary)] hover:text-white transition-all"><Plus size={12}/></button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-400 hover:text-red-600">
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            <div className="p-8 border-t border-[#E6D5B8] dark:border-zinc-800 bg-white dark:bg-zinc-900">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-black">{t('subtotal')}</p>
                  <p className="text-3xl font-serif font-black text-[var(--primary)]">₹{total}</p>
                </div>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                style={{ backgroundColor: cart.length > 0 ? 'var(--primary)' : '#ccc' }}
                className="w-full py-4 rounded-xl text-white font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all disabled:cursor-not-allowed"
              >
                {t('place_order')}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

















// import { motion, AnimatePresence } from 'framer-motion';
// import { X, ShoppingBag, Trash2, Plus, Minus, CheckCircle } from 'lucide-react';
// import { useApp } from '../context/AppContext';
// import toast from 'react-hot-toast';

// export const CartSidebar = () => {
//   const { isCartOpen, setIsCartOpen, cart, updateQty, removeFromCart, setCart, data } = useApp();

//   const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

//   // Function to handle Checkout
//   const handleCheckout = () => {
//     if (cart.length === 0) return;

//     // 1. Create Order Summary for WhatsApp (Optional but professional)
//     const orderDetails = cart
//       .map((item) => `${item.name} x${item.qty} - ₹${item.price * item.qty}`)
//       .join('%0A'); // %0A is a new line in URL
//     const message = `Hello ${data.brand.name}, I would like to order:%0A${orderDetails}%0A%0ATotal: ₹${total}`;
//     const whatsappLink = `https://wa.me/${data.brand.social.whatsapp}?text=${message}`;

//     // 2. Show Success Notification
//     toast.success('Order Placed Successfully!', {
//       duration: 5000,
//       icon: '👑',
//       style: {
//         borderRadius: '15px',
//         background: '#2A1A0A',
//         color: '#fff',
//       },
//     });

//     // 3. Optional: Open WhatsApp to actually send the order
//     // window.open(whatsappLink, '_blank');

//     // 4. Clear the Cart
//     setCart([]);

//     // 5. Close Sidebar after 1 second
//     setTimeout(() => {
//       setIsCartOpen(false);
//     }, 1000);
//   };

//   return (
//     <AnimatePresence>
//       {isCartOpen && (
//         <>
//           <motion.div 
//             initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//             onClick={() => setIsCartOpen(false)}
//             className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150]"
//           />
          
//           <motion.div 
//             initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
//             transition={{ type: 'spring', damping: 25, stiffness: 200 }}
//             className="fixed right-0 top-0 h-full w-full max-w-md bg-[#FDF8F1] z-[151] shadow-2xl flex flex-col"
//           >
//             <div className="p-6 border-b border-[#E6D5B8] flex justify-between items-center bg-white">
//               <h2 className="text-2xl font-serif font-black flex items-center gap-3 text-[#2A1A0A]">
//                 <ShoppingBag className="text-[#B47B25]" /> Your Order
//               </h2>
//               <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
//                 <X size={24} />
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto p-6 space-y-6">
//               {cart.length === 0 ? (
//                 <div className="text-center py-20 flex flex-col items-center justify-center opacity-30">
//                   <ShoppingBag size={80} className="mb-4 text-[#B47B25]" />
//                   <p className="text-xl font-bold font-serif">Empty Plate!</p>
//                   <p className="text-sm">Add some royal flavors to start.</p>
//                 </div>
//               ) : (
//                 cart.map(item => (
//                   <motion.div layout key={item.id} className="flex gap-4 items-center bg-white p-4 rounded-2xl border border-[#E6D5B8]/50 shadow-sm">
//                     <img src={item.image} className="w-20 h-20 rounded-xl object-cover" alt={item.name} />
//                     <div className="flex-1">
//                       <h4 className="font-bold text-[#2A1A0A]">{item.name}</h4>
//                       <p className="text-[#B47B25] font-black mb-2">₹{item.price}</p>
                      
//                       <div className="flex items-center gap-3">
//                         <button onClick={() => updateQty(item.id, -1)} className="p-1 border border-[#E6D5B8] rounded-md hover:bg-[#B47B25] hover:text-white transition-all"><Minus size={14}/></button>
//                         <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
//                         <button onClick={() => updateQty(item.id, 1)} className="p-1 border border-[#E6D5B8] rounded-md hover:bg-[#B47B25] hover:text-white transition-all"><Plus size={14}/></button>
//                       </div>
//                     </div>
//                     <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-400 hover:text-red-600 transition-colors">
//                       <Trash2 size={20} />
//                     </button>
//                   </motion.div>
//                 ))
//               )}
//             </div>

//             <div className="p-8 border-t border-[#E6D5B8] bg-white">
//               <div className="flex justify-between items-center mb-6">
//                 <div>
//                   <p className="text-sm text-gray-400 uppercase tracking-widest font-black">Subtotal</p>
//                   <p className="text-4xl font-serif font-black text-[#B47B25]">₹{total}</p>
//                 </div>
//               </div>
              
//               <button 
//                 onClick={handleCheckout}
//                 disabled={cart.length === 0}
//                 className={`w-full py-5 rounded-2xl text-lg font-black tracking-widest uppercase transition-all shadow-xl active:scale-95 ${
//                   cart.length > 0 
//                   ? 'bg-[#B47B25] text-white hover:bg-[#8C5E1B]' 
//                   : 'bg-gray-200 text-gray-400 cursor-not-allowed'
//                 }`}
//               >
//                 {cart.length > 0 ? 'Place Order Now' : 'Add Items to Checkout'}
//               </button>
              
//               <p className="text-[10px] text-center mt-4 text-gray-400 uppercase tracking-tighter">
//                 By clicking checkout, you agree to our royal terms of service.
//               </p>
//             </div>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   );
// };

