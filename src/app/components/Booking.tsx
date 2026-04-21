import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Calendar, Clock, User, Mail, Phone, Stethoscope } from 'lucide-react';
import { useState } from 'react';

export function Booking() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', time: '', service: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', date: '', time: '', service: '' }); }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const serviceOptions = language === 'en'
    ? ['General Checkup', 'Teeth Cleaning', 'Teeth Whitening', 'Dental Implants', 'Orthodontics', 'Emergency Care']
    : ['فحص عام', 'تنظيف الأسنان', 'تبييض الأسنان', 'زراعة الأسنان', 'تقويم الأسنان', 'رعاية طوارئ'];

  return (
    <section id="booking" className="py-24 bg-[#F0F7FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <p className="text-[#0EA5E9] font-semibold mb-3 text-xs tracking-[0.3em] uppercase">{t('bookingSubtitle')}</p>
          <h2 className="font-['Outfit'] text-4xl md:text-5xl font-bold text-[#0F172A]">{t('bookingTitle')}</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-white rounded-3xl shadow-sm p-8 md:p-12">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[#0369A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="font-['Outfit'] text-2xl font-bold text-[#0F172A] mb-2">{t('bookingConfirmed')}</h3>
                <p className="text-[#64748B]">{t('bookingMessage')}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2"><User className="w-4 h-4 inline mr-2 rtl:ml-2 rtl:mr-0" />{t('fullName')}</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2"><Mail className="w-4 h-4 inline mr-2 rtl:ml-2 rtl:mr-0" />{t('emailLabel')}</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2"><Phone className="w-4 h-4 inline mr-2 rtl:ml-2 rtl:mr-0" />{t('phoneLabel')}</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2"><Stethoscope className="w-4 h-4 inline mr-2 rtl:ml-2 rtl:mr-0" />{t('serviceType')}</label>
                    <select name="service" value={formData.service} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all">
                      <option value="">{t('selectService')}</option>
                      {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2"><Calendar className="w-4 h-4 inline mr-2 rtl:ml-2 rtl:mr-0" />{t('preferredDate')}</label>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-2"><Clock className="w-4 h-4 inline mr-2 rtl:ml-2 rtl:mr-0" />{t('preferredTime')}</label>
                    <select name="time" value={formData.time} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFB] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-transparent transition-all">
                      <option value="">{t('selectTime')}</option>
                      {['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-[#0369A1] text-white py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-[#0EA5E9] transition-colors shadow-lg">
                  {t('bookAppointment')}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
