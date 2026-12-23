import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#D4AF37]/20 bg-[#071A35]/78 py-3.5 shadow-[0_12px_40px_rgba(2,9,20,0.45)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-3"
            data-cursor="interactive"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B2345]/70 font-display text-sm font-semibold tracking-wider text-[#F2D58A] transition-all duration-300 group-hover:border-[#F2D58A] group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              HJ
            </span>
            <span className="font-display text-sm font-medium tracking-[0.26em] text-[#F5F5F2] transition-colors group-hover:text-[#F2D58A] sm:text-base">
              HARESH J
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`group relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F2D58A]'
                      : 'text-[#B8C2D1] hover:text-[#F5F5F2]'
                  }`}
                  data-cursor="interactive"
                >
                  {link.label}
                  {/* Gold underline hover & active indicator */}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#D4AF37] transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#0B2345]/70 text-[#F2D58A] backdrop-blur-md transition-colors hover:border-[#F2D58A] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#041022]/85 backdrop-blur-xl md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 flex h-full w-72 flex-col justify-center gap-6 border-l border-[#D4AF37]/25 bg-[#071A35]/95 px-8 shadow-2xl"
              aria-label="Mobile Navigation"
            >
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.35em] text-[#D4AF37]">
                Navigation
              </p>
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                    className={`flex items-center justify-between border-b border-[#D4AF37]/15 pb-3 font-display text-lg tracking-[0.18em] transition-colors ${
                      isActive ? 'text-[#F2D58A]' : 'text-[#F5F5F2]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                    )}
                  </motion.a>
                );
              })}
              <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-[#B8C2D1]/70">
                Learn • Innovate • Grow
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
