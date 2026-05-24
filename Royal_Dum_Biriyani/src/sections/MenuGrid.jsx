import { ShoppingCart } from 'lucide-react';
import { useApp } from '../context/AppContext'

export const MenuGrid = () => {
  const { data } = useApp();
  return (
    <section className="max-w-7xl mx-auto px-10 py-20 bg-white/50">
      <div className="flex items-center justify-center gap-4 mb-10">
        <div className="h-px w-20 bg-royal-gold/30"></div>
        <h2 className="text-4xl font-black">OUR MENU</h2>
        <div className="h-px w-20 bg-royal-gold/30"></div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {data.categories.map((cat, idx) => (
          <button key={cat} className={`px-8 py-2 rounded-md font-bold transition-all border ${idx === 0 ? 'bg-royal-gold text-white' : 'bg-transparent text-royal-dark/60 border-royal-accent'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.menu.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-xl border border-royal-accent hover:shadow-2xl transition-all group">
            <div className="overflow-hidden rounded-lg h-48 mb-4">
              <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-duration-500" />
            </div>
            <h3 className="text-xl font-bold mb-1">{item.name}</h3>
            <p className="text-royal-gold text-2xl font-black mb-4">₹{item.price}</p>
            <button className="w-full py-3 bg-royal-gold text-white rounded-md font-bold flex items-center justify-center gap-2 hover:bg-royal-goldDark">
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};