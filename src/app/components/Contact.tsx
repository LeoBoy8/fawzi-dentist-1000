import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function Contact() {
  const { t, language } = useLanguage();

  const contactInfo = [
    { icon: MapPin, title: t('location'), detail: t('locationAddress') },
    { icon: Clock, title: t('hours'), detail: t('hoursTime') },
    { icon: Phone, title: t('phone'), detail: t('phoneNumber') },
    { icon: Mail, title: t('email'), detail: t('emailAddress') },
  ];

  return (
    <section id="contact" className="py-24 bg-[#F8FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('contactSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('contactTitle')}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="text-center bg-white rounded-2xl p-8 shadow-sm">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-[#F0F7FF] rounded-full mb-4">
                <item.icon className="w-6 h-6 text-[#0369A1]" />
              </div>
              <h3 className="font-medium text-[#0F172A] mb-2">{item.title}</h3>
              <p className="text-[#64748B] text-sm whitespace-pre-line">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="rounded-2xl overflow-hidden h-64 md:h-80 bg-[#E2E8F0] flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-8 h-8 text-[#0369A1]/30 mx-auto mb-3" />
            <p className="text-[#64748B] text-sm">{language === 'en' ? 'Interactive map would be embedded here' : 'سيتم تضمين خريطة تفاعلية هنا'}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
