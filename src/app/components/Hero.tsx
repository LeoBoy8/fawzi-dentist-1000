import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Clock, User, Phone, Stethoscope } from 'lucide-react';
import { useState } from 'react';

export function Hero() {
  const { t, language } = useLanguage();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '', service: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setFormData({ name: '', phone: '', date: '', time: '', service: '' }); }, 3000);
  };

  const serviceOptions = language === 'en'
    ? ['General Checkup', 'Teeth Cleaning', 'Teeth Whitening', 'Dental Implants', 'Orthodontics', 'Emergency Care']
    : ['فحص عام', 'تنظيف الأسنان', 'تبييض الأسنان', 'زراعة الأسنان', 'تقويم الأسنان', 'رعاية طوارئ'];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden py-24 md:py-0">
      <motion.div style={{ y }} className="absolute inset-0 z-0 scale-110">
        <ImageWithFallback src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80" alt="Modern dental clinic" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0369A1]/60 via-[#0369A1]/40 to-[#0F172A]/70" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left rtl:lg:text-right">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="inline-block text-xs font-medium tracking-[0.3em] uppercase text-white/70 mb-6">
              {language === 'en' ? 'Modern Dental Care' : 'رعاية أسنان حديثة'}
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15 }} className="font-['Outfit'] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {t('heroTitle')}
            </motion.h1>
            <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="h-[2px] w-20 bg-[#0EA5E9] mb-6 mx-auto lg:mx-0 rtl:lg:mr-0" />
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="text-lg text-white/80 mb-8 max-w-lg mx-auto lg:mx-0">
              {t('heroSubtitle')}
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.55 }}
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border border-white/40 text-white rounded-full hover:bg-white/10 transition-all text-sm font-medium tracking-wide"
            >
              {t('ourServices')}
            </motion.button>
          </div>

          {/* Right: Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-2xl">
              <h3 className="font-['Outfit'] text-xl font-bold text-[#0F172A] mb-1">
                {t('bookingTitle')}
              </h3>
              <p className="text-[#64748B] text-sm mb-6">
                {language === 'en' ? 'Fill in your details and we\'ll get back to you' : 'أدخل بياناتك وسنعود إليك'}
              </p>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                  <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-[#0369A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-['Outfit'] text-lg font-bold text-[#0F172A] mb-1">{t('bookingConfirmed')}</h4>
                  <p className="text-[#64748B] text-sm">{t('bookingMessage')}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required
                      placeholder={t('fullName')}
                      className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all" />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required
                      placeholder={t('phoneLabel')}
                      className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all" />
                  </div>

                  <div className="relative">
                    <Stethoscope className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                    <select name="service" value={formData.service} onChange={handleChange} required
                      className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all appearance-none">
                      <option value="">{t('selectService')}</option>
                      {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Calendar className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                      <input type="date" name="date" value={formData.date} onChange={handleChange} required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all" />
                    </div>
                    <div className="relative">
                      <Clock className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                      <select name="time" value={formData.time} onChange={handleChange} required
                        className="w-full pl-10 rtl:pr-10 rtl:pl-4 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] text-sm focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all appearance-none">
                        <option value="">{t('selectTime')}</option>
                        {['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
                    className="w-full bg-[#0369A1] text-white py-3.5 rounded-xl font-semibold text-sm tracking-wide hover:bg-[#0EA5E9] transition-colors shadow-lg">
                    {t('bookNow')}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
