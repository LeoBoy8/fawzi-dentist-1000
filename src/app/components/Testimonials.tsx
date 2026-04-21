import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Testimonials() {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: { en: 'Maria Santos', ar: 'ماريا سانتوس' },
      role: { en: 'Patient since 2018', ar: 'مريضة منذ 2018' },
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: { en: 'Pearl Dental completely transformed my smile. The team is incredibly professional and made me feel comfortable throughout the entire process. I couldn\'t be happier with the results!', ar: 'حوّلت بيرل دينتال ابتسامتي بالكامل. الفريق محترف بشكل لا يصدق وجعلني أشعر بالراحة طوال العملية. لا يمكنني أن أكون أسعد بالنتائج!' },
    },
    {
      name: { en: 'David Park', ar: 'ديفيد بارك' },
      role: { en: 'Patient since 2020', ar: 'مريض منذ 2020' },
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: { en: 'I used to be terrified of the dentist, but Dr. Mitchell and her team changed that completely. They\'re patient, gentle, and truly care about their patients\' well-being.', ar: 'كنت أخاف من طبيب الأسنان، لكن الدكتورة ميتشل وفريقها غيّروا ذلك تماماً. هم صبورون ولطيفون ويهتمون حقاً برفاهية مرضاهم.' },
    },
    {
      name: { en: 'Fatima Al-Zahra', ar: 'فاطمة الزهراء' },
      role: { en: 'Patient since 2019', ar: 'مريضة منذ 2019' },
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      text: { en: 'The facility is state-of-the-art and the staff is wonderful. My children love coming here — that says everything about how welcoming they are.', ar: 'المنشأة حديثة والطاقم رائع. أطفالي يحبون القدوم هنا — وهذا يقول كل شيء عن مدى ترحيبهم.' },
    },
  ];

  return (
    <section className="py-24 bg-[#F0F7FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('testimonialsSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('testimonialsTitle')}</h2>
        </motion.div>
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div animate={{ x: `${-activeIndex * 100}%` }} transition={{ duration: 0.5, ease: 'easeInOut' }} className="flex">
              {testimonials.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm p-8 md:p-12 relative">
                    <Quote className="absolute top-8 left-8 rtl:right-8 rtl:left-auto w-12 h-12 text-[#E2E8F0]" />
                    <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                      <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-[#E2E8F0] flex-shrink-0">
                        <ImageWithFallback src={t.image} alt={t.name[language]} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 text-center md:text-left rtl:md:text-right">
                        <div className="flex justify-center md:justify-start rtl:md:justify-end gap-1 mb-4">
                          {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                        </div>
                        <p className="text-[#64748B] text-lg leading-relaxed mb-6 italic">"{t.text[language]}"</p>
                        <h4 className="font-['Outfit'] text-lg font-bold text-[#0F172A]">{t.name[language]}</h4>
                        <p className="text-[#0EA5E9] text-sm">{t.role[language]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveIndex(i)} className={`h-2 rounded-full transition-all duration-300 ${activeIndex === i ? 'bg-[#0369A1] w-8' : 'bg-[#E2E8F0] w-2'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
