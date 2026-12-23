import React from 'react';

interface CircuitOverlayProps {
  variant?: 'hero' | 'experience' | 'subtle';
  className?: string;
}

/**
 * Fine metallic gold electronic circuit traces with subtle flowing light pulses.
 */
export const CircuitOverlay: React.FC<CircuitOverlayProps> = ({
  variant = 'subtle',
  className = '',
}) => {
  if (variant === 'experience') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          className="h-full w-full opacity-35"
          viewBox="0 0 1200 650"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="expGoldGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
              <stop offset="50%" stopColor="#F2D58A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Base static PCB traces */}
          <g stroke="#D4AF37" strokeOpacity="0.18" strokeWidth="1.2">
            <path d="M0 110 H240 L290 160 H520 L560 120 H900 L940 160 H1200" />
            <path d="M0 240 H160 L210 290 H410 L460 340 H820 L880 280 H1200" />
            <path d="M0 480 H290 L350 420 H690 L750 480 H1020 L1070 430 H1200" />
            <path d="M120 0 V180 L170 230 V420" />
            <path d="M1040 650 V490 L980 430 V220" />
            <circle cx="290" cy="160" r="3.5" fill="#071A35" stroke="#D4AF37" />
            <circle cx="560" cy="120" r="3.5" fill="#071A35" stroke="#D4AF37" />
            <circle cx="460" cy="340" r="3.5" fill="#071A35" stroke="#D4AF37" />
            <circle cx="880" cy="280" r="3.5" fill="#071A35" stroke="#D4AF37" />
            <circle cx="350" cy="420" r="3.5" fill="#071A35" stroke="#D4AF37" />
            <circle cx="750" cy="480" r="3.5" fill="#071A35" stroke="#D4AF37" />
          </g>

          {/* Animated light pulse signals */}
          <path
            d="M0 110 H240 L290 160 H520 L560 120 H900 L940 160 H1200"
            stroke="url(#expGoldGrad)"
            strokeWidth="1.8"
            className="animate-circuit-trace"
          />
          <path
            d="M0 240 H160 L210 290 H410 L460 340 H820 L880 280 H1200"
            stroke="url(#expGoldGrad)"
            strokeWidth="1.6"
            className="animate-circuit-trace-reverse"
          />
          <path
            d="M0 480 H290 L350 420 H690 L750 480 H1020 L1070 430 H1200"
            stroke="url(#expGoldGrad)"
            strokeWidth="1.6"
            className="animate-circuit-trace-slow"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          className="h-full w-full opacity-40"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="heroPulse" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
              <stop offset="50%" stopColor="#F2D58A" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Left wing circuit traces */}
          <g stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1">
            <path d="M0 210 H190 L240 260 H360" />
            <path d="M0 320 H130 L180 370 H300" />
            <path d="M0 640 H180 L230 590 H340" />
            <circle cx="360" cy="260" r="3" fill="#071A35" stroke="#D4AF37" />
            <circle cx="300" cy="370" r="3" fill="#071A35" stroke="#D4AF37" />
            <circle cx="340" cy="590" r="3" fill="#071A35" stroke="#D4AF37" />
          </g>
          {/* Right wing circuit traces */}
          <g stroke="#D4AF37" strokeOpacity="0.2" strokeWidth="1">
            <path d="M1440 210 H1250 L1200 260 H1080" />
            <path d="M1440 320 H1310 L1260 370 H1140" />
            <path d="M1440 640 H1260 L1210 590 H1100" />
            <circle cx="1080" cy="260" r="3" fill="#071A35" stroke="#D4AF37" />
            <circle cx="1140" cy="370" r="3" fill="#071A35" stroke="#D4AF37" />
            <circle cx="1100" cy="590" r="3" fill="#071A35" stroke="#D4AF37" />
          </g>
          {/* Subtle animated pulses */}
          <path
            d="M0 210 H190 L240 260 H360"
            stroke="url(#heroPulse)"
            strokeWidth="1.5"
            className="animate-circuit-trace"
          />
          <path
            d="M1440 210 H1250 L1200 260 H1080"
            stroke="url(#heroPulse)"
            strokeWidth="1.5"
            className="animate-circuit-trace-reverse"
          />
          <path
            d="M0 640 H180 L230 590 H340"
            stroke="url(#heroPulse)"
            strokeWidth="1.5"
            className="animate-circuit-trace-slow"
          />
          <path
            d="M1440 640 H1260 L1210 590 H1100"
            stroke="url(#heroPulse)"
            strokeWidth="1.5"
            className="animate-circuit-trace-slow"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden opacity-20 ${className}`}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#D4AF37" strokeOpacity="0.22" strokeWidth="1">
          <path d="M0 80 H200 L250 130 H480" />
          <path d="M1200 320 H980 L930 270 H700" />
          <circle cx="480" cy="130" r="3" fill="#071A35" stroke="#D4AF37" />
          <circle cx="700" cy="270" r="3" fill="#071A35" stroke="#D4AF37" />
        </g>
      </svg>
    </div>
  );
};
