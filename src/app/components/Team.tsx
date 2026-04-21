import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Team() {
  const { language, t } = useLanguage();

  const doctors = [
    {
      name: { en: 'Dr. Sarah Mitchell', ar: 'د. سارة ميتشل' },
      role: { en: 'Lead Dentist, DDS', ar: 'طبيبة أسنان رئيسية' },
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: { en: 'Dr. Ahmed Al-Rashid', ar: 'د. أحمد الراشد' },
      role: { en: 'Orthodontist, DMD', ar: 'أخصائي تقويم أسنان' },
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: { en: 'Dr. Lisa Chen', ar: 'د. ليزا تشين' },
      role: { en: 'Cosmetic Specialist', ar: 'أخصائية تجميل' },
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964ae17?auto=format&fit=crop&w=400&q=80',
    },
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('teamSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('teamTitle')}</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {doctors.map((doc, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center group">
              <div className="relative overflow-hidden rounded-2xl mb-5 aspect-[3/4]">
                <ImageWithFallback src={doc.image} alt={doc.name[language]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="font-['Outfit'] text-lg font-bold text-[#0F172A]">{doc.name[language]}</h3>
              <p className="text-[#0EA5E9] text-sm mt-1">{doc.role[language]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
