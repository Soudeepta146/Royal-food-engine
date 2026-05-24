import { useApp } from '../context/AppContext';

export const Reservation = () => {
    const { t } = useApp();
    return (
    <section id="reserve" className="py-24 px-10 bg-white">
      <div className="max-w-4xl mx-auto bg-royal-bg p-12 rounded-[40px] border border-royal-accent shadow-sm">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold mb-4">Book A Table</h2>
          <p className="text-royal-dark/50">Join us for an unforgettable royal dining experience.</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Full Name" className="p-4 rounded-xl border border-royal-accent bg-white outline-none focus:border-royal-gold transition-all" />
          <input type="number" placeholder="Number of Guests" className="p-4 rounded-xl border border-royal-accent bg-white outline-none focus:border-royal-gold transition-all" />
          <input type="date" className="p-4 rounded-xl border border-royal-accent bg-white outline-none focus:border-royal-gold transition-all" />
          <input type="time" className="p-4 rounded-xl border border-royal-accent bg-white outline-none focus:border-royal-gold transition-all" />
          <textarea placeholder="Special Requests" className="md:col-span-2 p-4 rounded-xl border border-royal-accent bg-white h-32 outline-none focus:border-royal-gold transition-all"></textarea>
          <button className="md:col-span-2 btn-gold py-5 rounded-xl uppercase tracking-widest">{t('reserve_btn')}</button>
        </form>
      </div>
    </section>
  );
};