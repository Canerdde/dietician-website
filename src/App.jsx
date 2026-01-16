import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, MonitorPlay, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './i18n';
import Button from './components/ui/Button';
import Services from './components/Services';
import About from './components/About';
import Blog from './components/Blog';
import BMICalculator from './components/BMICalculator';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import FloatingActions from './components/ui/FloatingActions';
import { useConsoleProtection } from './hooks/useConsoleProtection';

function App() {
  useConsoleProtection(); // Activate security measures

  const { t, i18n } = useTranslation();

  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans" dir={i18n.dir()}>
      <Navbar />

      {/* Background Decor */}
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 bg-white" />
      <div className="fixed top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-sage-100/60 blur-[120px] -z-10" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-yellow-50/60 blur-[100px] -z-10" />
      <div className="fixed top-[40%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-sage-50/30 blur-[100px] -z-10" />

      {/* Hero Section */}
      <main className="container mx-auto px-4 pt-32 pb-16 md:py-32 flex flex-col items-center justify-center min-h-[90dvh]">
        <div className="text-center max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto space-y-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-2 text-sage-700 font-medium bg-white/60 py-2 px-6 rounded-full w-fit mx-auto backdrop-blur-md border border-white shadow-sm"
            >
              <Leaf size={16} className="text-sage-600" />
              <span className="tracking-wide text-sm uppercase">{t('hero.badge')}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tight"
            >
              <span className="block mb-2 md:mb-0">{t('hero.title_line1')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-600 to-sage-400">{t('hero.title_highlight1')}</span></span>
              <span className="block">{t('hero.title_line2')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-600 to-sage-400">{t('hero.title_highlight2')}</span></span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed px-4 md:px-0"
            >
              {t('hero.description')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full px-4 sm:px-0"
            >
              <Button
                href="#contact"
                variant="primary"
                icon={ArrowRight}
                className="w-full sm:w-auto shadow-xl shadow-sage-200/50 hover:shadow-2xl hover:shadow-sage-300/50"
              >
                {t('hero.cta_primary')}
              </Button>
              <Button
                href="#about"
                variant="outline"
                icon={Sparkles}
                className="w-full sm:w-auto bg-white/50 backdrop-blur-sm hover:bg-white"
              >
                {t('hero.cta_secondary')}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Other Sections */}
      <section id="services">
        <Services />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="blog">
        <Blog />
      </section>

      <section id="bmi">
        <BMICalculator />
      </section>

      <FAQ />
      <Contact />
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
