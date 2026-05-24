import React from 'react';
import * as Icons from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Contact = () => {
  const { t } = useApp();

  const socialLinks = [
    { Icon: Icons.Instagram, name: "Instagram" },
    { Icon: Icons.Facebook, name: "Facebook" }, 
    { Icon: Icons.Twitter, name: "Twitter" },
    { Icon: Icons.Mail, name: "Mail" }
  ];

  return (
    <section id="contact" className="py-24 px-6 md:px-10 bg-[#2A1A0A] text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <h2 className="text-5xl font-serif font-black mb-8">{t('contact_title')}</h2>
          <p className="text-[#E6D5B8]/60 mb-12 text-lg leading-relaxed">
            {t('contact_desc')}
          </p>
          <div className="flex gap-6">
            {socialLinks.map((social, idx) => {
              const Component = social.Icon || Icons.HelpCircle;
              return (
                <a key={idx} href="#" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-[#B47B25] transition-all text-[#B47B25] hover:text-white">
                  <Component size={24} />
                </a>
              );
            })}
          </div>
        </div>
        
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder={t('name_ph')} className="w-full p-5 bg-white/5 border border-white/10 rounded-xl outline-none focus:border-[#B47B25] transition-all text-white" />
          <input type="email" placeholder={t('email_ph')} className="w-full p-5 bg-white/5 border border-white/10 rounded-xl outline-none focus:border-[#B47B25] transition-all text-white" />
          <textarea placeholder={t('msg_ph')} className="w-full p-5 bg-white/5 border border-white/10 rounded-xl h-40 outline-none focus:border-[#B47B25] transition-all text-white"></textarea>
          <button className="bg-[#B47B25] text-white w-full py-5 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-[#8C5E1B] transition-all shadow-xl">
            {t('send_msg')}
          </button>
        </form>
      </div>
    </section>
  );
};



