import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { LoadingScreen } from './components/LoadingScreen';
import { PromoBanner } from './components/PromoBanner';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { Testimonials } from './components/Testimonials';
import { Team } from './components/Team';
import { Booking } from './components/Booking';
import { Insurance } from './components/Insurance';
import { FAQ } from './components/FAQ';
import { Newsletter } from './components/Newsletter';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <LanguageProvider>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      {!isLoading && (
        <div className="min-h-screen">
          <PromoBanner />
          <Navigation />
          <Hero />
          <Stats />
          <About />
          <Services />
          <BeforeAfter />
          <Testimonials />
          <Team />
          <Booking />
          <Insurance />
          <FAQ />
          <Newsletter />
          <Contact />
          <Footer />
          <ScrollToTop />
        </div>
      )}
    </LanguageProvider>
  );
}
