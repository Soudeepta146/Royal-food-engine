import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { useApp } from '../context/AppContext';

const reviews = [
  { name: "Ankur sen", text: "The aroma of the Dum Biryani takes me back to the streets of Old Delhi. Absolutely royal!", rating: 5 },
  { name: "Priya Sharma", text: "Best Biryani in town. The spices are perfectly balanced and the meat is tender.", rating: 5 },
  { name: "Rahul Verma", text: "The presentation and the taste are both 10/10. Highly recommended!", rating: 5 }
];

export const Testimonials = () => {
    const { t } = useApp();
    return (
    <section className="py-24 px-10 bg-white">
        <SectionTitle title={t('reviews_title')} subtitle={t('reviews_sub')} />
      {/* <SectionTitle title="What Our Guests Say" subtitle="Reviews" /> */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((rev, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -10 }}
            className="p-8 rounded-[30px] bg-[#FDF8F1] border border-[#E6D5B8] relative"
          >
            <Quote className="text-[#B47B25]/20 absolute top-6 right-6" size={48} />
            <div className="flex gap-1 mb-4">
              {[...Array(rev.rating)].map((_, i) => (
                <span key={i} className="text-[#B47B25]">★</span>
              ))}
            </div>
            <p className="text-[#2A1A0A]/70 italic mb-6">"{rev.text}"</p>
            <h4 className="font-bold text-[#2A1A0A]">— {rev.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
};