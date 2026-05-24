import { MapPin, Phone, Clock } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import {useApp} from '../context/AppContext';

export const Locations = () => {
    const { t } = useApp();
  return (
    <section id="locations" className="py-24 px-10 bg-royal-bg">
      <SectionTitle title={t('loc_title')} subtitle={t('loc_sub')} />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/3 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-royal-accent shadow-sm">
            <h3 className="text-2xl font-serif font-bold mb-6 text-royal-gold">{t('main_branch')}</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <MapPin className="text-royal-gold shrink-0" />
                <p className="text-royal-dark/70">123 Royal Plaza, Heritage Road, Kolkata - 700001</p>
              </div>
              <div className="flex gap-4">
                <Phone className="text-royal-gold shrink-0" />
                <p className="text-royal-dark/70">+91 98765 43210</p>
              </div>
              <div className="flex gap-4">
                <Clock className="text-royal-gold shrink-0" />
                <p className="text-royal-dark/70">11:00 AM - 11:30 PM</p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-2/3 h-[400px] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.3343992748!2d88.26495021235142!3d22.535427318536125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882db4908f667%3A0x43e330e68f6c2cbc!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1716550000000!5m2!1sen!2sin" 
            className="w-full h-full border-0"
            allowFullScreen="" 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};