import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Send } from 'lucide-react';
import { useState } from 'react';

export function Newsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); setEmail(''); setTimeout(() => setSubmitted(false), 3000); };

  return (
    <section className="py-24 bg-[#0369A1]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="text-sky-200/70 font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('newsletterSubtitle')}</p>
          <h2 className="font-['Outfit'] text-3xl md:text-4xl font-bold text-white mb-4">{t('newsletterTitle')}</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">{t('newsletterText')}</p>
          {submitted ? (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sky-200 font-medium">Thank you for subscribing!</motion.p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder={t('newsletterPlaceholder')} className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent text-sm" />
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="px-6 py-3.5 bg-white text-[#0369A1] rounded-full font-semibold text-sm hover:bg-sky-50 transition-colors flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />{t('subscribe')}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
