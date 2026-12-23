import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Cable,
  Code2,
  Cpu,
  Flame,
  Layers,
  MessageSquare,
  Network,
  ShieldCheck,
  Sparkles,
  Wifi,
  Wrench,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ApiSkill } from '../lib/api';
import { TiltCard } from './TiltCard';

const iconMap: Record<ApiSkill['iconKey'], React.ReactNode> = {
  code: <Code2 size={20} />,
  cpu: <Cpu size={20} />,
  activity: <Activity size={20} />,
  wifi: <Wifi size={20} />,
  network: <Network size={20} />,
  sparkles: <Sparkles size={20} />,
  message: <MessageSquare size={20} />,
  flame: <Flame size={20} />,
  layers: <Layers size={20} />,
  cable: <Cable size={20} />,
  wrench: <Wrench size={20} />,
  shield: <ShieldCheck size={20} />,
};

const groupMeta: Record<
  ApiSkill['category'],
  { label: string; subtitle: string }
> = {
  Technical: {
    label: 'Technical Skills',
    subtitle: 'Core electronics, embedded systems & programming foundations',
  },
  Professional: {
    label: 'Professional Skills',
    subtitle: 'Adaptability, teamwork & clear engineering communication',
  },
  Additional: {
    label: 'Additional Skills',
    subtitle: 'Industrial hardware handling, soldering & quality practices',
  },
};

export const SkillsSection: React.FC = () => {
  const { skills } = usePortfolio();
  const [activeTab, setActiveTab] = useState<
    'all' | 'Technical' | 'Professional' | 'Additional'
  >('all');

  const grouped = useMemo(() => {
    const categories: ApiSkill['category'][] = [
      'Technical',
      'Professional',
      'Additional',
    ];
    return categories
      .filter((cat) => activeTab === 'all' || activeTab === cat)
      .map((cat) => ({
        id: cat,
        label: groupMeta[cat].label,
        subtitle: groupMeta[cat].subtitle,
        items: skills
          .filter((s) => s.category === cat)
          .sort((a, b) => (a.order || 0) - (b.order || 0)),
      }))
      .filter((g) => g.items.length > 0);
  }, [skills, activeTab]);

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle ambient side glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#D4AF37]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-center text-center"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D4AF37]">
              Capabilities
            </span>
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
          <h2 className="font-display text-3xl font-medium tracking-[0.04em] sm:text-4xl lg:text-5xl">
            <span className="text-gold-gradient">My Technical Arsenal</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B8C2D1] sm:text-base">
            A grounded blend of core electronics, practical sensor assembly, industrial
            soldering, and collaborative engineering skills—presented without inflated
            metrics.
          </p>

          {/* Refined Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {[
              { id: 'all', label: 'All Skills' },
              { id: 'Technical', label: 'Technical' },
              { id: 'Professional', label: 'Professional' },
              { id: 'Additional', label: 'Additional' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveTab(
                      tab.id as 'all' | 'Technical' | 'Professional' | 'Additional'
                    )
                  }
                  className={`rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                    selected
                      ? 'bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#C89B28] text-[#071A35] shadow-[0_6px_24px_rgba(212,175,55,0.3)]'
                      : 'border border-[#D4AF37]/25 bg-[#0B2345]/50 text-[#B8C2D1] hover:border-[#D4AF37]/60 hover:text-[#F2D58A]'
                  }`}
                  data-cursor="interactive"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Skill Category Groups */}
        <div className="space-y-14">
          {grouped.map((group) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#D4AF37]/20 pb-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-xl font-medium tracking-[0.08em] text-[#F2D58A] sm:text-2xl">
                    {group.label}
                  </h3>
                  <p className="mt-1 text-xs text-[#B8C2D1] sm:text-sm">
                    {group.subtitle}
                  </p>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D4AF37]/80">
                  {group.items.length} {group.items.length === 1 ? 'Skill' : 'Skills'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((skill, idx) => (
                  <motion.div
                    key={skill._id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <TiltCard
                      maxTilt={6}
                      className="glass-panel glass-panel-hover h-full rounded-2xl p-6"
                    >
                      <div className="flex h-full flex-col">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#071A35]/80 text-[#F2D58A] shadow-[0_0_24px_rgba(212,175,55,0.12)]">
                            {iconMap[skill.iconKey] || <Cpu size={20} />}
                          </div>
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]/60" />
                        </div>

                        <h4 className="text-base font-semibold tracking-wide text-[#F5F5F2]">
                          {skill.name}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[#B8C2D1] sm:text-[13px]">
                          {skill.detail}
                        </p>

                        {/* Minimal gold hairline accent — no fabricated percentage */}
                        <div className="mt-auto pt-5">
                          <div className="h-[1px] w-full bg-gradient-to-r from-[#D4AF37]/50 via-[#D4AF37]/15 to-transparent" />
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
