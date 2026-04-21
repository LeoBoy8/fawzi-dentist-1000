import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Users, Award, Star, Calendar } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

export function Stats() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const stats = [
    { icon: Users, value: 20000, suffix: '+', label: t('statsPatients') },
    { icon: Calendar, value: 12, suffix: '+', label: t('statsExperience') },
    { icon: Award, value: 15, suffix: '+', label: t('statsAwards') },
    { icon: Star, value: 4.9, suffix: '/5', label: t('statsRating') },
  ];

  return (
    <section ref={ref} className="py-16 bg-[#0369A1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-white/10 rounded-full mb-4">
                <stat.icon className="w-6 h-6 text-sky-200" />
              </div>
              <Counter end={stat.value} suffix={stat.suffix} isVisible={isVisible} delay={i * 0.1} />
              <p className="text-sky-200/70 mt-2 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ end, suffix, isVisible, delay }: { end: number; suffix: string; isVisible: boolean; delay: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    const steps = 60; const inc = end / steps; let cur = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        cur += inc;
        if (cur >= end) { setCount(end); clearInterval(interval); } else { setCount(Math.floor(cur)); }
      }, 2000 / steps);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [end, isVisible, delay]);
  return <div className="font-['Outfit'] text-3xl md:text-4xl font-bold text-white">{end === 4.9 ? count.toFixed(1) : count.toLocaleString()}{suffix}</div>;
}
