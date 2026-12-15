import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { LogisticsExpertise } from './components/LogisticsExpertise';
import { Education } from './components/Education';
import { SkillsAndLanguages } from './components/SkillsAndLanguages';
import { Objective } from './components/Objective';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function PortfolioShell() {
  const { language, isRtl } = useLanguage();

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#081321] text-[#1E293B] dark:text-slate-100 transition-colors duration-300 ${
        isRtl ? 'font-arabic' : 'font-sans'
      }`}
    >
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={language}
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.92 }}
          transition={{ duration: 0.2 }}
          className="flex-1"
        >
          <Hero />
          <About />
          <Experience />
          <LogisticsExpertise />
          <Education />
          <SkillsAndLanguages />
          <Objective />
          <Contact />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <PortfolioShell />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
