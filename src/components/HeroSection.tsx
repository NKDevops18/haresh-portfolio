import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronDown, Mail } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CircuitOverlay } from './CircuitOverlay';
import { MagneticButton } from './MagneticButton';

export const HeroSection: React.FC = () => {
  const { profile } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth parallax depth on scroll
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#071A35] pb-14 pt-24 lg:h-screen lg:min-h-[700px] lg:py-0"
    >
      {/* Ambient Royal Navy Radial Lighting (anchored toward the right portrait side) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 62% at 72% 48%, rgba(22, 62, 118, 0.56) 0%, rgba(7, 26, 53, 0.9) 56%, rgba(4, 16, 34, 1) 100%)',
        }}
      />

      {/* Golden Circuit Trace Wings */}
      <CircuitOverlay variant="hero" className="z-[1]" />

      {/* Main Split Container: Text LEFT / Portrait RIGHT */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* LEFT COLUMN — Typography & Magnetic CTAs */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          {/* Subtle Gold Eyebrow Line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 flex items-center gap-3 sm:mb-5"
          >
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37] sm:w-12 lg:from-[#D4AF37] lg:to-[#F2D58A]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#F2D58A] sm:text-[11px]">
              {profile.tagline}
            </span>
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37] sm:w-12 lg:hidden" />
          </motion.div>

          {/* Main Display Name */}
          <motion.h1
            initial={{ opacity: 0, y: 24, letterSpacing: '0.24em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.12em' }}
            transition={{ duration: 0.95, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-semibold leading-[1.06] tracking-[0.12em] text-[#F5F5F2] drop-shadow-[0_10px_30px_rgba(4,16,34,0.85)] sm:text-6xl md:text-7xl xl:text-[5.25rem]"
          >
            <span className="text-gold-gradient">{profile.fullName}</span>
          </motion.h1>

          {/* Primary Role Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-base font-medium tracking-[0.04em] text-[#F5F5F2]/95 sm:mt-5 sm:text-lg md:text-xl"
          >
            {profile.degreeHeadline}
          </motion.p>

          {/* Creative Identity Line */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-[11px] font-light uppercase tracking-[0.2em] text-[#B8C2D1] sm:text-xs"
          >
            {profile.rolesLine}
          </motion.p>

          {/* Subtle Gold Hairline Accent */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left' }}
            className="mt-7 h-[1px] w-44 bg-gradient-to-r from-[#D4AF37]/80 via-[#F2D58A]/45 to-transparent lg:w-64"
          />

          {/* Two Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center gap-3.5 sm:flex-row sm:gap-5 lg:items-start"
          >
            <MagneticButton variant="primary" onClick={() => scrollTo('about')}>
              Explore My Journey
              <ArrowDownRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </MagneticButton>

            <MagneticButton variant="secondary" onClick={() => scrollTo('contact')}>
              <Mail size={14} className="text-[#F2D58A]" />
              Contact Me
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN — Luxury Framed Portrait with Golden Rim Light */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, x: 28, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[310px] sm:max-w-[360px] lg:max-w-[430px]">
            {/* Soft Golden Rim Light Halo behind portrait */}
            <div
              aria-hidden="true"
              className="animate-pulse-glow pointer-events-none absolute -inset-6 -z-10 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(242, 213, 138, 0.34) 0%, rgba(212, 175, 55, 0.14) 42%, rgba(7, 26, 53, 0) 74%)',
                filter: 'blur(34px)',
              }}
            />

            {/* Luxury Gold Corner Brackets */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2.5 -top-2.5 z-20 h-10 w-10 border-l-2 border-t-2 border-[#D4AF37]/80"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-20 h-10 w-10 border-b-2 border-r-2 border-[#D4AF37]/80"
            />

            {/* Glassmorphism Portrait Frame */}
            <div className="glass-panel relative overflow-hidden rounded-2xl p-2.5 shadow-[0_30px_80px_rgba(2,9,20,0.65)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#041022]">
                <img
                  src={profile.heroPortraitUrl}
                  alt={`${profile.fullName} — ${profile.degreeHeadline}`}
                  className="h-full w-full select-none object-cover object-top"
                  style={{
                    filter: 'contrast(1.05) brightness(0.99) saturate(1.03)',
                  }}
                  loading="eager"
                />

                {/* Subtle Royal Navy bottom gradient fade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#041022]/80 via-[#071A35]/20 to-transparent"
                />

                {/* Subtle golden rim reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 55% 45% at 50% 18%, rgba(242, 213, 138, 0.1) 0%, transparent 70%)',
                    mixBlendMode: 'screen',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[#D4AF37]/80 transition-colors hover:text-[#F2D58A] lg:flex"
      >
        <ChevronDown size={16} className="animate-bounce" />
      </motion.button>
    </section>
  );
};
