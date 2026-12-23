import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { api } from '../lib/api';
import { TiltCard } from './TiltCard';

export const ContactSection: React.FC = () => {
  const { profile } = usePortfolio();

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot field for spam prevention
  });
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const contactItems = [
    {
      label: 'Phone',
      value: profile.contact.phone,
      helper: 'Tap to call directly',
      href: `tel:${profile.contact.phone.replace(/\s+/g, '')}`,
      icon: <Phone size={22} />,
      external: false,
    },
    {
      label: 'Email',
      value: profile.contact.email,
      helper: 'Open email application',
      href: `mailto:${profile.contact.email}`,
      icon: <Mail size={22} />,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: profile.contact.linkedinLabel,
      helper: 'Connect on LinkedIn',
      href: profile.contact.linkedinUrl,
      icon: <Linkedin size={22} />,
      external: true,
    },
    {
      label: 'GitHub',
      value: profile.contact.githubLabel,
      helper: 'View GitHub profile',
      href: profile.contact.githubUrl,
      icon: <Github size={22} />,
      external: true,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setNotice({
        type: 'error',
        text: 'Please fill in all required fields before sending.',
      });
      return;
    }

    if (form.message.trim().length < 10) {
      setNotice({
        type: 'error',
        text: 'Please write a message of at least 10 characters.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        website: form.website,
      });

      setNotice({
        type: 'success',
        text:
          res.message ||
          'Thank you! Your message has been sent securely and saved.',
      });
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
    } catch (err) {
      setNotice({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Unable to send your message right now. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#05142A]/80 py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle golden glow beneath */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D4AF37]">
              Get In Touch
            </span>
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
          <h2 className="font-display text-3xl font-medium tracking-[0.04em] sm:text-4xl lg:text-5xl">
            <span className="text-gold-gradient">
              Let&apos;s Connect &amp; Create Something Amazing
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B8C2D1] sm:text-base">
            Open to meaningful conversations, collaborations, internships, and creative
            technology opportunities.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {contactItems.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D58A]"
              data-cursor="interactive"
            >
              <TiltCard
                maxTilt={5}
                className="glass-panel glass-panel-hover h-full rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#071A35]/85 text-[#F2D58A] transition-all duration-300 group-hover:border-[#F2D58A] group-hover:bg-[#D4AF37] group-hover:text-[#071A35] group-hover:shadow-[0_0_24px_rgba(242,213,138,0.45)]">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                        {item.label}
                      </p>
                      <p className="mt-1.5 break-words text-[15px] font-semibold tracking-wide text-[#F5F5F2] transition-colors group-hover:text-[#F2D58A] sm:text-base lg:text-lg">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs text-[#B8C2D1]">{item.helper}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#D4AF37]/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F2D58A]"
                  />
                </div>
              </TiltCard>
            </motion.a>
          ))}
        </div>

        {/* Integrated Backend Contact Form (matching Royal Navy + Metallic Gold luxury style) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <div className="glass-panel rounded-2xl p-7 sm:p-10">
            <div className="mb-7 flex flex-col justify-between gap-2 border-b border-[#D4AF37]/20 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
                  Direct Inquiry
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium tracking-[0.04em] text-[#F5F5F2]">
                  Send a Message
                </h3>
              </div>
              <p className="text-xs text-[#B8C2D1]">
                Validated, sanitized &amp; stored securely.
              </p>
            </div>

            {notice && (
              <div
                role="status"
                className={`mb-6 flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm ${
                  notice.type === 'success'
                    ? 'border-emerald-400/35 bg-emerald-950/40 text-emerald-200'
                    : 'border-rose-400/35 bg-rose-950/40 text-rose-200'
                }`}
              >
                {notice.type === 'success' ? (
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" />
                ) : (
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-300" />
                )}
                <span>{notice.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Hidden honeypot for bots */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#071A35]/75 px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#B8C2D1]/45 outline-none transition-colors focus:border-[#F2D58A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#071A35]/75 px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#B8C2D1]/45 outline-none transition-colors focus:border-[#F2D58A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={150}
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Collaboration, Internship, or Project Inquiry"
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#071A35]/75 px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#B8C2D1]/45 outline-none transition-colors focus:border-[#F2D58A]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  maxLength={2500}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me a bit about what you'd like to discuss..."
                  className="w-full resize-y rounded-xl border border-[#D4AF37]/25 bg-[#071A35]/75 px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#B8C2D1]/45 outline-none transition-colors focus:border-[#F2D58A]"
                />
              </div>

              <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                <p className="text-[11px] text-[#B8C2D1]/75">
                  Protected with rate limiting, input sanitization &amp; spam checks.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#C89B28] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#071A35] shadow-[0_12px_36px_rgba(212,175,55,0.28)] transition-all duration-300 hover:shadow-[0_16px_44px_rgba(242,213,138,0.42)] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                  data-cursor="interactive"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
