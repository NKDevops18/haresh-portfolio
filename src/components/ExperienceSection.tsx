import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CircuitOverlay } from './CircuitOverlay';

export const ExperienceSection: React.FC = () => {
  const { experience } = usePortfolio();
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#05142A]/70 py-24 sm:py-32 lg:py-36"
    >
      {/* Industrial technology animated circuit background */}
      <CircuitOverlay variant="experience" />

      {/* Ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0E3160]/30 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-start"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-[#D4AF37] to-transparent" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D4AF37]">
              Industry Exposure
            </span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-[0.04em] sm:text-4xl lg:text-5xl">
            <span className="text-gold-gradient">Professional Experience</span>
          </h2>
        </motion.div>

        {/* Cinematic Vertical Timeline */}
        <div className="relative pl-8 sm:pl-12">
          {/* Vertical animated gold timeline spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute bottom-2 left-2.5 top-2 w-[1.5px] bg-gradient-to-b from-[#F2D58A] via-[#D4AF37] to-[#D4AF37]/15 sm:left-4"
          />

          {experience.map((exp, idx) => (
            <motion.div
              key={exp._id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Timeline glowing node */}
              <div className="absolute -left-[29px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#F2D58A] bg-[#071A35] shadow-[0_0_20px_rgba(242,213,138,0.65)] sm:-left-[41px] sm:h-6 sm:w-6">
                <div className="h-2 w-2 rounded-full bg-[#F2D58A]" />
              </div>

              <div className="glass-panel glass-panel-hover rounded-2xl p-7 sm:p-10">
                {/* Header Row */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/20 pb-6 sm:flex-row sm:items-start">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#071A35]/75 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F2D58A]">
                      <Briefcase size={12} />
                      Industrial Internship
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-[0.04em] text-[#F5F5F2] sm:text-3xl">
                      {exp.company}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[#F2D58A]">
                      {exp.position}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col gap-2 text-xs text-[#B8C2D1] sm:items-end">
                    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37]/20 bg-[#0B2345]/60 px-3.5 py-1.5 font-medium text-[#F5F5F2]">
                      <Calendar size={13} className="shrink-0 text-[#D4AF37]" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap px-1 text-[#B8C2D1]">
                      <MapPin size={13} className="shrink-0 text-[#D4AF37]" />
                      {exp.location || 'Hosur, Tamil Nadu'}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="mt-7">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
                    Key Responsibilities &amp; Practical Exposure
                  </p>
                  <ul className="space-y-4">
                    {exp.highlights.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.08 * i,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3.5 text-sm leading-relaxed text-[#B8C2D1] sm:text-[15px]"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-[#D4AF37]"
                        />
                        <span className="text-[#F5F5F2]/90">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
