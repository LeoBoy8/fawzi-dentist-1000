import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { CreditCard, Shield, Percent, BadgeCheck } from 'lucide-react';

export function Insurance() {
  const { t, language } = useLanguage();

  const options = [
    { icon: Shield, title: { en: 'Major Insurance', ar: 'تأمين رئيسي' }, desc: { en: 'We accept most major dental insurance plans', ar: 'نقبل معظم خطط تأمين الأسنان الرئيسية' } },
    { icon: CreditCard, title: { en: 'Flexible Payment', ar: 'دفع مرن' }, desc: { en: 'Credit cards, debit, and digital payments accepted', ar: 'نقبل بطاقات الائتمان والخصم والمدفوعات الرقمية' } },
    { icon: Percent, title: { en: 'Interest-Free Plans', ar: 'خطط بدون فوائد' }, desc: { en: '0% financing available for qualifying treatments', ar: 'تمويل بنسبة 0% متاح للعلاجات المؤهلة' } },
    { icon: BadgeCheck, title: { en: 'Membership Plan', ar: 'خطة العضوية' }, desc: { en: 'Annual plan for uninsured patients with discounts', ar: 'خطة سنوية للمرضى غير المؤمنين مع خصومات' } },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('insuranceSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('insuranceTitle')}</h2>
          <p className="text-[#64748B] mt-4 max-w-2xl mx-auto">{t('insuranceText')}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {options.map((opt, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="bg-[#F8FAFB] rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#F0F7FF] rounded-xl flex items-center justify-center mx-auto mb-4">
                <opt.icon className="w-6 h-6 text-[#0369A1]" />
              </div>
              <h3 className="font-['Outfit'] font-bold text-[#0F172A] mb-2">{opt.title[language]}</h3>
              <p className="text-[#64748B] text-sm">{opt.desc[language]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
