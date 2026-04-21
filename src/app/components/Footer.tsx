import { useLanguage } from '../context/LanguageContext';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-[#0F172A] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-['Outfit'] text-xl font-bold text-white">
            {language === 'ar' ? 'بيرل دينتال' : 'Pearl Dental'}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/40 text-sm mr-2 rtl:ml-2 rtl:mr-0">{t('followUs')}</span>
            {[Instagram, Facebook, Twitter].map((Icon, index) => (
              <a key={index} href="#" className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors">
                <Icon className="w-4 h-4 text-white/60" />
              </a>
            ))}
          </div>
          <p className="text-white/30 text-sm">© 2024 Pearl Dental. {t('allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  );
}
