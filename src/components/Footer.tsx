import React from 'react';
import { Github, Linkedin, Lock, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const { profile } = usePortfolio();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[#D4AF37]/20 bg-[#041022] py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        {/* Monogram Crest */}
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#071A35] font-display text-sm font-semibold tracking-wider text-[#F2D58A]">
          HJ
        </div>

        <h2 className="font-display text-2xl font-medium tracking-[0.26em] text-gold-gradient sm:text-3xl">
          {profile.fullName}
        </h2>

        <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.38em] text-[#D4AF37]/90">
          {profile.tagline}
        </p>

        <p className="mt-4 font-editorial text-lg italic text-[#B8C2D1]">
          &ldquo;{PROFILE.footerTagline}&rdquo;
        </p>

        {/* Social Icons */}
        <div className="mt-7 flex items-center gap-4">
          {[
            {
              href: `tel:${profile.contact.phone.replace(/\s+/g, '')}`,
              label: `Call ${profile.fullName}`,
              icon: <Phone size={16} />,
              external: false,
            },
            {
              href: `mailto:${profile.contact.email}`,
              label: `Email ${profile.fullName}`,
              icon: <Mail size={16} />,
              external: false,
            },
            {
              href: profile.contact.linkedinUrl,
              label: 'LinkedIn',
              icon: <Linkedin size={16} />,
              external: true,
            },
            {
              href: profile.contact.githubUrl,
              label: 'GitHub',
              icon: <Github size={16} />,
              external: true,
            },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.external ? '_blank' : undefined}
              rel={social.external ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/25 bg-[#071A35] text-[#B8C2D1] transition-all duration-300 hover:border-[#F2D58A] hover:bg-[#0B2345] hover:text-[#F2D58A] hover:shadow-[0_0_20px_rgba(212,175,55,0.28)]"
              data-cursor="interactive"
            >
              {social.icon}
            </a>
          ))}
        </div>

        <div className="gold-divider my-8 w-full max-w-md" />

        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] tracking-[0.18em] text-[#B8C2D1]/70">
          <span>
            © {year} {profile.fullName}. All rights reserved.
          </span>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/20 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#B8C2D1]/65 transition-colors hover:border-[#D4AF37]/60 hover:text-[#F2D58A]"
              data-cursor="interactive"
            >
              <Lock size={11} />
              Admin
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};
