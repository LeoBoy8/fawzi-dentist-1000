import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    home: 'Home', about: 'About', services: 'Services', team: 'Our Team', contact: 'Contact',
    heroTitle: 'Your Smile, Our Passion',
    heroSubtitle: 'Advanced dental care with a gentle touch — modern technology meets compassionate treatment',
    bookNow: 'Book Appointment', ourServices: 'Our Services',
    aboutTitle: 'About Our Practice', aboutSubtitle: 'WHY CHOOSE US',
    aboutText1: 'Founded in 2012, Pearl Dental has been providing exceptional dental care to families across the community. Our state-of-the-art facility combines cutting-edge technology with a warm, welcoming environment.',
    aboutText2: 'We believe every patient deserves personalized care. From routine cleanings to complex procedures, our team of experienced professionals is committed to making your visit comfortable and stress-free.',
    servicesTitle: 'Our Services', servicesSubtitle: 'COMPREHENSIVE CARE',
    generalDentistry: 'General Dentistry', generalDesc: 'Routine checkups, cleanings, fillings, and preventive care to keep your smile healthy.',
    cosmeticDentistry: 'Cosmetic Dentistry', cosmeticDesc: 'Teeth whitening, veneers, and smile makeovers to enhance your natural beauty.',
    orthodontics: 'Orthodontics', orthodonticsDesc: 'Braces, clear aligners, and bite correction for a perfectly aligned smile.',
    implants: 'Dental Implants', implantsDesc: 'Permanent tooth replacement solutions that look and feel completely natural.',
    pediatric: 'Pediatric Dentistry', pediatricDesc: 'Gentle, fun dental care designed specifically for children of all ages.',
    emergency: 'Emergency Care', emergencyDesc: 'Same-day emergency appointments for urgent dental issues and pain relief.',
    teamTitle: 'Meet Our Doctors', teamSubtitle: 'EXPERT CARE',
    contactTitle: 'Get In Touch', contactSubtitle: 'WE\'RE HERE FOR YOU',
    location: 'Location', locationAddress: '456 Medical Plaza, Suite 200',
    hours: 'Hours', hoursTime: 'Mon – Fri: 8AM – 6PM\nSat: 9AM – 2PM',
    phone: 'Phone', phoneNumber: '+1 (555) 234-5678',
    email: 'Email', emailAddress: 'info@pearldental.com',
    followUs: 'Follow Us', allRightsReserved: 'All rights reserved.',
    promoBanner: 'New patients: Free consultation + X-ray — Book today!',
    statsPatients: 'Happy Patients', statsExperience: 'Years Experience', statsAwards: 'Awards', statsRating: 'Rating',
    testimonialsTitle: 'Patient Reviews', testimonialsSubtitle: 'WHAT OUR PATIENTS SAY',
    beforeAfterTitle: 'Smile Transformations', beforeAfterSubtitle: 'REAL RESULTS',
    bookingTitle: 'Book Your Appointment', bookingSubtitle: 'SCHEDULE A VISIT',
    fullName: 'Full Name', emailLabel: 'Email', phoneLabel: 'Phone',
    preferredDate: 'Preferred Date', preferredTime: 'Preferred Time', selectTime: 'Select time',
    serviceType: 'Service Type', selectService: 'Select service',
    bookAppointment: 'Book Appointment',
    bookingConfirmed: 'Appointment Requested!', bookingMessage: 'We\'ll confirm your appointment via email within 24 hours.',
    insuranceTitle: 'Insurance & Payment', insuranceSubtitle: 'FLEXIBLE OPTIONS',
    insuranceText: 'We accept most major insurance plans and offer flexible payment options including interest-free financing.',
    faqTitle: 'Common Questions', faqSubtitle: 'FAQ',
    newsletterTitle: 'Dental Health Tips', newsletterSubtitle: 'STAY INFORMED',
    newsletterText: 'Get expert dental health advice, special offers, and practice updates delivered to your inbox.',
    newsletterPlaceholder: 'Your email address', subscribe: 'Subscribe',
  },
  ar: {
    home: 'الرئيسية', about: 'من نحن', services: 'خدماتنا', team: 'فريقنا', contact: 'اتصل بنا',
    heroTitle: 'ابتسامتك، شغفنا',
    heroSubtitle: 'رعاية أسنان متقدمة بلمسة لطيفة — تكنولوجيا حديثة تلتقي بالعلاج الرحيم',
    bookNow: 'احجز موعد', ourServices: 'خدماتنا',
    aboutTitle: 'عن عيادتنا', aboutSubtitle: 'لماذا تختارنا',
    aboutText1: 'تأسست عيادة بيرل دينتال في عام 2012، وتقدم رعاية أسنان استثنائية للعائلات في جميع أنحاء المجتمع. منشأتنا الحديثة تجمع بين أحدث التقنيات وبيئة دافئة ومرحبة.',
    aboutText2: 'نؤمن بأن كل مريض يستحق رعاية شخصية. من التنظيف الروتيني إلى الإجراءات المعقدة، فريقنا من المحترفين ذوي الخبرة ملتزم بجعل زيارتك مريحة وخالية من التوتر.',
    servicesTitle: 'خدماتنا', servicesSubtitle: 'رعاية شاملة',
    generalDentistry: 'طب الأسنان العام', generalDesc: 'فحوصات روتينية، تنظيف، حشوات، ورعاية وقائية للحفاظ على صحة ابتسامتك.',
    cosmeticDentistry: 'طب الأسنان التجميلي', cosmeticDesc: 'تبييض الأسنان، القشور، وتجميل الابتسامة لتعزيز جمالك الطبيعي.',
    orthodontics: 'تقويم الأسنان', orthodonticsDesc: 'تقويم معدني، مصففات شفافة، وتصحيح الإطباق لابتسامة مثالية.',
    implants: 'زراعة الأسنان', implantsDesc: 'حلول استبدال دائمة تبدو وتشعر بشكل طبيعي تماماً.',
    pediatric: 'طب أسنان الأطفال', pediatricDesc: 'رعاية أسنان لطيفة وممتعة مصممة خصيصاً للأطفال من جميع الأعمار.',
    emergency: 'رعاية طوارئ', emergencyDesc: 'مواعيد طوارئ في نفس اليوم لمشاكل الأسنان العاجلة وتخفيف الألم.',
    teamTitle: 'تعرف على أطبائنا', teamSubtitle: 'رعاية متخصصة',
    contactTitle: 'تواصل معنا', contactSubtitle: 'نحن هنا من أجلك',
    location: 'الموقع', locationAddress: '٤٥٦ بلازا الطبية، جناح ٢٠٠',
    hours: 'ساعات العمل', hoursTime: 'الإثنين – الجمعة: ٨ صباحاً – ٦ مساءً\nالسبت: ٩ صباحاً – ٢ مساءً',
    phone: 'الهاتف', phoneNumber: '+1 (555) 234-5678',
    email: 'البريد الإلكتروني', emailAddress: 'info@pearldental.com',
    followUs: 'تابعنا', allRightsReserved: 'جميع الحقوق محفوظة.',
    promoBanner: 'للمرضى الجدد: استشارة مجانية + أشعة سينية — احجز اليوم!',
    statsPatients: 'مريض سعيد', statsExperience: 'سنوات خبرة', statsAwards: 'جائزة', statsRating: 'التقييم',
    testimonialsTitle: 'آراء المرضى', testimonialsSubtitle: 'ماذا يقول مرضانا',
    beforeAfterTitle: 'تحولات الابتسامة', beforeAfterSubtitle: 'نتائج حقيقية',
    bookingTitle: 'احجز موعدك', bookingSubtitle: 'حدد زيارتك',
    fullName: 'الاسم الكامل', emailLabel: 'البريد الإلكتروني', phoneLabel: 'الهاتف',
    preferredDate: 'التاريخ المفضل', preferredTime: 'الوقت المفضل', selectTime: 'اختر الوقت',
    serviceType: 'نوع الخدمة', selectService: 'اختر الخدمة',
    bookAppointment: 'احجز موعد',
    bookingConfirmed: 'تم طلب الموعد!', bookingMessage: 'سنؤكد موعدك عبر البريد الإلكتروني خلال 24 ساعة.',
    insuranceTitle: 'التأمين والدفع', insuranceSubtitle: 'خيارات مرنة',
    insuranceText: 'نقبل معظم خطط التأمين الرئيسية ونقدم خيارات دفع مرنة بما في ذلك التمويل بدون فوائد.',
    faqTitle: 'أسئلة شائعة', faqSubtitle: 'الأسئلة المتكررة',
    newsletterTitle: 'نصائح صحة الأسنان', newsletterSubtitle: 'ابقَ على اطلاع',
    newsletterText: 'احصل على نصائح صحية متخصصة وعروض خاصة وتحديثات العيادة في بريدك.',
    newsletterPlaceholder: 'بريدك الإلكتروني', subscribe: 'اشترك',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  const t = (key: string): string => translations[language][key as keyof (typeof translations)['en']] || key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      <div dir={language === 'ar' ? 'rtl' : 'ltr'} className={language === 'ar' ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
