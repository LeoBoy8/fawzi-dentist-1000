import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BeforeAfter() {
  const { t, language } = useLanguage();

  const cases = [
    {
      before: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=500&q=80',
      after: 'https://images.unsplash.com/photo-1581585090259-2fff42446528?auto=format&fit=crop&w=500&q=80',
      treatment: { en: 'Teeth Whitening', ar: 'تبييض الأسنان' },
    },
    {
      before: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=500&q=80',
      after: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=500&q=80',
      treatment: { en: 'Dental Veneers', ar: 'قشور الأسنان' },
    },
    {
      before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=500&q=80',
      after: 'https://images.unsplash.com/photo-1629909615957-be38d48fbbe4?auto=format&fit=crop&w=500&q=80',
      treatment: { en: 'Orthodontic Treatment', ar: 'علاج تقويمي' },
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('beforeAfterSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('beforeAfterTitle')}</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="bg-[#F8FAFB] rounded-2xl overflow-hidden shadow-sm">
              <div className="grid grid-cols-2 gap-1">
                <div className="relative">
                  <ImageWithFallback src={c.before} alt="Before" className="w-full aspect-square object-cover" />
                  <span className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">{language === 'en' ? 'Before' : 'قبل'}</span>
                </div>
                <div className="relative">
                  <ImageWithFallback src={c.after} alt="After" className="w-full aspect-square object-cover" />
                  <span className="absolute bottom-2 right-2 bg-[#0369A1]/80 text-white text-xs px-2 py-1 rounded">{language === 'en' ? 'After' : 'بعد'}</span>
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="font-['Outfit'] font-bold text-[#0F172A]">{c.treatment[language]}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
