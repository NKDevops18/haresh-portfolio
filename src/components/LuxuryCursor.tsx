import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

/**
 * Refined custom cursor for desktop devices only.
 * Displays a crisp metallic gold dot and trailing halo ring.
 */
export const LuxuryCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 700, damping: 42 });
  const cursorY = useSpring(-100, { stiffness: 700, damping: 42 });
  const ringX = useSpring(-100, { stiffness: 180, damping: 24 });
  const ringY = useSpring(-100, { stiffness: 180, damping: 24 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const handleMove = (e: MouseEvent) => {
      setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, [data-cursor="interactive"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, ringX, ringY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing luxury ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 54 : 32,
          height: isHovering ? 54 : 32,
          borderColor: isHovering
            ? 'rgba(242, 213, 138, 0.78)'
            : 'rgba(212, 175, 55, 0.42)',
          backgroundColor: isHovering
            ? 'rgba(212, 175, 55, 0.08)'
            : 'rgba(212, 175, 55, 0)',
        }}
        transition={{ duration: 0.22 }}
        className="fixed left-0 top-0 rounded-full border"
      />
      {/* Inner metallic dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 0.55 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#F2D58A] shadow-[0_0_12px_rgba(242,213,138,0.85)]"
      />
    </div>
  );
};
