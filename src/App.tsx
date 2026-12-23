import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import { AmbientScene } from './components/AmbientScene';
import { LuxuryCursor } from './components/LuxuryCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname === '/admin'
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1450);

    const onPopState = () => {
      setIsAdminRoute(window.location.pathname === '/admin');
    };
    window.addEventListener('popstate', onPopState);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const navigate = (path: '/' | '/admin') => {
    window.history.pushState({}, '', path);
    setIsAdminRoute(path === '/admin');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        {isAdminRoute ? (
          <AdminDashboard onBackToPortfolio={() => navigate('/')} />
        ) : (
          <div className="relative min-h-screen overflow-x-clip bg-[#071A35] text-[#F5F5F2]">
            <LoadingScreen isLoading={isLoading} />
            <LuxuryCursor />
            <AmbientScene />

            <div className="relative z-10">
              <Navbar />
              <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ExperienceSection />
                <EducationSection />
                <ContactSection />
              </main>
              <Footer onOpenAdmin={() => navigate('/admin')} />
            </div>
          </div>
        )}
      </PortfolioProvider>
    </MotionConfig>
  );
}

export default App;
