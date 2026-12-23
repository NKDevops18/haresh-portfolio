import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}) => {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    setPos({ x, y });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const baseStyles =
    variant === 'primary'
      ? 'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#C89B28] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#071A35] shadow-[0_12px_36px_rgba(212,175,55,0.28)] transition-shadow duration-300 hover:shadow-[0_16px_44px_rgba(242,213,138,0.42)] sm:px-8 sm:py-4'
      : 'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#D4AF37]/50 bg-[#0B2345]/55 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F2] backdrop-blur-md transition-all duration-300 hover:border-[#F2D58A] hover:bg-[#0B2345]/85 hover:text-[#F2D58A] hover:shadow-[0_12px_32px_rgba(212,175,55,0.16)] sm:px-8 sm:py-4';

  const content = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.5 }}
        className={`${baseStyles} ${className}`}
        data-cursor="interactive"
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.5 }}
      className={`${baseStyles} ${className}`}
      data-cursor="interactive"
    >
      {content}
    </motion.button>
  );
};
