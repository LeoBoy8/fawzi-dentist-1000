import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Stethoscope, Sparkles, AlignCenter, CircleDot, Baby, Siren } from 'lucide-react';

export function Services() {
  const { t } = useLanguage();

  const services = [
    { icon: Stethoscope, title: t('generalDentistry'), desc: t('generalDesc') },
    { icon: Sparkles, title: t('cosmeticDentistry'), desc: t('cosmeticDesc') },
    { icon: AlignCenter, title: t('orthodontics'), desc: t('orthodonticsDesc') },
    { icon: CircleDot, title: t('implants'), desc: t('implantsDesc') },
    { icon: Baby, title: t('pediatric'), desc: t('pediatricDesc') },
    { icon: Siren, title: t('emergency'), desc: t('emergencyDesc') },
  ];

  return (
    <section id="services" className="py-24 bg-[#F0F7FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('servicesSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('servicesTitle')}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-14 h-14 bg-[#F0F7FF] group-hover:bg-[#0369A1] rounded-xl flex items-center justify-center mb-5 transition-colors">
                <service.icon className="w-6 h-6 text-[#0369A1] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-['Outfit'] text-lg font-bold text-[#0F172A] mb-3">{service.title}</h3>
              <p className="text-[#64748B] text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
