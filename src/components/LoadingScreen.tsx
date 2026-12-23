import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#041022]"
        >
          {/* Ambient center glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

          {/* Monogram crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6 flex h-20 w-20 items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-[#D4AF37]/30 border-t-[#F2D58A]"
            />
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-gold-gradient">
              HJ
            </span>
          </motion.div>

          {/* Wordmark */}
          <motion.h1
            initial={{ opacity: 0, y: 12, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.32em' }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-2xl font-medium text-[#F5F5F2] sm:text-3xl"
          >
            HARESH J
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-3 text-[11px] font-medium uppercase tracking-[0.42em] text-[#D4AF37]"
          >
            Learn • Innovate • Grow
          </motion.p>

          {/* Gold hairline progress bar */}
          <div className="relative mt-8 h-[1.5px] w-48 overflow-hidden rounded-full bg-[#D4AF37]/15">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-gradient-to-r from-[#D4AF37] via-[#F2D58A] to-[#D4AF37]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
