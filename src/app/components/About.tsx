import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Shield, Heart, Zap } from 'lucide-react';

export function About() {
  const { t, language } = useLanguage();

  const features = [
    { icon: Shield, title: { en: 'Certified Experts', ar: 'خبراء معتمدون' }, desc: { en: 'Board-certified dentists', ar: 'أطباء أسنان معتمدون' } },
    { icon: Heart, title: { en: 'Patient-First', ar: 'المريض أولاً' }, desc: { en: 'Compassionate care always', ar: 'رعاية حنونة دائماً' } },
    { icon: Zap, title: { en: 'Latest Technology', ar: 'أحدث التقنيات' }, desc: { en: 'State-of-the-art equipment', ar: 'أحدث المعدات' } },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('aboutSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('aboutTitle')}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="space-y-6">
            <p className="text-[#64748B] text-lg leading-relaxed">{t('aboutText1')}</p>
            <p className="text-[#64748B] text-lg leading-relaxed">{t('aboutText2')}</p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {features.map((f, i) => (
                <div key={i} className="text-center p-4 bg-[#F0F7FF] rounded-2xl">
                  <f.icon className="w-6 h-6 text-[#0369A1] mx-auto mb-2" />
                  <div className="font-semibold text-sm text-[#0F172A]">{f.title[language]}</div>
                  <div className="text-xs text-[#64748B] mt-1">{f.desc[language]}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
            <div className="overflow-hidden rounded-2xl">
              <ImageWithFallback src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80" alt="Dental care" className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="absolute -bottom-6 -left-6 rtl:-right-6 rtl:left-auto bg-[#0369A1] rounded-2xl p-6 text-white">
              <div className="font-['Outfit'] text-3xl font-bold">12+</div>
              <div className="text-white/80 text-sm">{language === 'en' ? 'Years of Care' : 'سنة من الرعاية'}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
