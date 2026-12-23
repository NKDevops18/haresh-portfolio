import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const EducationSection: React.FC = () => {
  const { education } = usePortfolio();
  return (
    <section
      id="education"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 bottom-1/4 h-80 w-80 rounded-full bg-[#D4AF37]/8 blur-[120px]"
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
              Foundation
            </span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-[0.04em] sm:text-4xl lg:text-5xl">
            <span className="text-gold-gradient">Academic Journey</span>
          </h2>
        </motion.div>

        {/* Academic Timeline */}
        <div className="relative pl-8 sm:pl-12">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute bottom-2 left-2.5 top-2 w-[1.5px] bg-gradient-to-b from-[#F2D58A] via-[#D4AF37] to-transparent sm:left-4"
          />

          {education.map((edu, idx) => (
            <motion.div
              key={edu._id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Timeline Crest Node */}
              <div className="absolute -left-[29px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#F2D58A] bg-[#071A35] shadow-[0_0_18px_rgba(212,175,55,0.6)] sm:-left-[41px] sm:h-6 sm:w-6">
                <div className="h-2 w-2 rounded-full bg-[#F2D58A]" />
              </div>

              <div className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-7 sm:p-10">
                {/* Subtle golden diagonal accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D4AF37]/8 blur-3xl"
                />

                <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#071A35]/80 text-[#F2D58A] shadow-[0_0_24px_rgba(212,175,55,0.12)] sm:flex">
                      <GraduationCap size={26} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                        Bachelor of Engineering
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-medium leading-snug tracking-[0.04em] text-[#F5F5F2] sm:text-2xl lg:text-[1.7rem]">
                        {edu.institution}
                      </h3>
                      <p className="mt-2 text-base font-medium text-[#F2D58A]">
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-col sm:items-end">
                    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37]/35 bg-[#0B2345]/75 px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#F2D58A]">
                      <Calendar size={13} className="shrink-0" />
                      {edu.period}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4AF37]/20 bg-[#071A35]/70 px-3.5 py-1 text-[11px] font-medium text-[#B8C2D1]">
                      <Award size={12} className="shrink-0 text-[#D4AF37]" />
                      {edu.status}
                    </span>
                  </div>
                </div>

                <div className="gold-divider my-6" />

                <p className="relative z-10 text-sm leading-[1.85] text-[#B8C2D1] sm:text-[15px]">
                  {edu.milestones && edu.milestones.length > 0
                    ? edu.milestones[0].description
                    : 'Building a strong foundation in electronics, communication engineering, IoT systems, and practical industrial hardware while pursuing creative disciplines in UI/UX, graphic design, and digital media.'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
