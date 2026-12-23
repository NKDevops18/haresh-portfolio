import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { TiltCard } from './TiltCard';
import { CircuitOverlay } from './CircuitOverlay';

export const AboutSection: React.FC = () => {
  const { profile } = usePortfolio();
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-36"
    >
      <CircuitOverlay variant="subtle" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-start lg:mb-16"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-[#D4AF37] to-transparent" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D4AF37]">
              About Me
            </span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-[0.04em] text-[#F5F5F2] sm:text-4xl lg:text-5xl">
            <span className="text-gold-gradient">{profile.aboutHeading}</span>
          </h2>
        </motion.div>

        {/* Two-column Luxury Layout */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Portrait Card with 3D Tilt & Gold Corner Brackets */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative">
              {/* Outer ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#D4AF37]/10 blur-2xl"
              />

              {/* Luxury corner brackets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-2.5 -top-2.5 z-20 h-9 w-9 border-l-2 border-t-2 border-[#D4AF37]/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-20 h-9 w-9 border-b-2 border-r-2 border-[#D4AF37]/70"
              />

              <TiltCard
                maxTilt={5}
                className="glass-panel rounded-2xl p-3"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#041022]">
                  <img
                    src={profile.aboutPortraitUrl}
                    alt={`Portrait of ${profile.fullName}`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                  {/* Subtle bottom navy gradient & nameplate */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#041022]/95 via-[#071A35]/45 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <p className="font-display text-lg font-semibold tracking-[0.14em] text-[#F2D58A]">
                        {profile.fullName}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#B8C2D1]">
                        B.E. ECE • 3rd Year
                      </p>
                    </div>
                    <span className="rounded-full border border-[#D4AF37]/40 bg-[#071A35]/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F2D58A] backdrop-blur-md">
                      2024–2028
                    </span>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>

          {/* Right: Editorial Bio & Focus Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-2xl p-7 sm:p-10">
              <div className="space-y-5 text-[15px] leading-[1.85] text-[#F5F5F2]/90 sm:text-base">
                {profile.aboutParagraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.12 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      index === 0
                        ? 'font-editorial text-xl leading-[1.65] text-[#F5F5F2] sm:text-2xl'
                        : 'text-[#B8C2D1]'
                    }
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <div className="gold-divider my-8" />

              {/* Creative & Technical Interest Chips */}
              <div>
                <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
                  <Sparkles size={13} />
                  <span>Areas of Passion</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {PROFILE.creativeFocus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#D4AF37]/25 bg-[#0B2345]/60 px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#F5F5F2]/90 transition-all duration-300 hover:border-[#F2D58A]/60 hover:bg-[#11315D]/70 hover:text-[#F2D58A]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dual Identity Strip */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3.5 rounded-xl border border-[#D4AF37]/15 bg-[#071A35]/55 p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0B2345] text-[#F2D58A]">
                    <Compass size={17} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide text-[#F5F5F2]">
                      Engineering Mind
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8C2D1]">
                      IoT systems, sensor testing, assembly & emerging electronics.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl border border-[#D4AF37]/15 bg-[#071A35]/55 p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0B2345] text-[#F2D58A]">
                    <Layers size={17} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide text-[#F5F5F2]">
                      Creative Craft
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8C2D1]">
                      UI/UX, graphic design, photo & video editing with Adobe tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
