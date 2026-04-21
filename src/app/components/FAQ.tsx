import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function FAQ() {
  const { t, language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: { en: 'How often should I visit the dentist?', ar: 'كم مرة يجب أن أزور طبيب الأسنان؟' }, a: { en: 'We recommend visiting every 6 months for routine checkups and cleanings. However, some patients may need more frequent visits depending on their oral health needs.', ar: 'نوصي بالزيارة كل 6 أشهر للفحوصات والتنظيف الروتيني. ومع ذلك، قد يحتاج بعض المرضى لزيارات أكثر تكراراً حسب احتياجاتهم.' } },
    { q: { en: 'Do you accept dental insurance?', ar: 'هل تقبلون تأمين الأسنان؟' }, a: { en: 'Yes! We accept most major dental insurance plans. Our team will help verify your coverage and explain your benefits before any treatment.', ar: 'نعم! نقبل معظم خطط تأمين الأسنان الرئيسية. سيساعد فريقنا في التحقق من تغطيتك وشرح مزاياك قبل أي علاج.' } },
    { q: { en: 'What should I do in a dental emergency?', ar: 'ماذا أفعل في حالة طوارئ أسنان؟' }, a: { en: 'Call us immediately at +1 (555) 234-5678. We offer same-day emergency appointments during office hours. For after-hours emergencies, our answering service will guide you.', ar: 'اتصل بنا فوراً على +1 (555) 234-5678. نقدم مواعيد طوارئ في نفس اليوم خلال ساعات العمل. لحالات الطوارئ خارج ساعات العمل، خدمة الرد ستوجهك.' } },
    { q: { en: 'Is teeth whitening safe?', ar: 'هل تبييض الأسنان آمن؟' }, a: { en: 'Professional teeth whitening performed at our clinic is completely safe. We use FDA-approved products and customize the treatment to minimize sensitivity.', ar: 'تبييض الأسنان المهني في عيادتنا آمن تماماً. نستخدم منتجات معتمدة من FDA ونخصص العلاج لتقليل الحساسية.' } },
  ];

  return (
    <section className="py-24 bg-[#F8FAFB]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('faqSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('faqTitle')}</h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left rtl:text-right">
                <span className="font-['Outfit'] font-semibold text-[#0F172A] pr-4 rtl:pl-4 rtl:pr-0">{faq.q[language]}</span>
                <ChevronDown className={`w-5 h-5 text-[#64748B] flex-shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <div className="px-6 pb-6 text-[#64748B] leading-relaxed">{faq.a[language]}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
