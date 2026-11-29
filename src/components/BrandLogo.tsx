import {motion} from 'motion/react';

interface BrandLogoProps {
  variant?: 'horizontal' | 'compact' | 'intro' | 'footer';
  animated?: boolean;
}

export function BrandLogo({
  variant = 'horizontal',
  animated = false,
}: BrandLogoProps) {
  const isIntro = variant === 'intro';
  const isCompact = variant === 'compact';

  const emblemSize = isIntro
    ? 'h-20 w-20 sm:h-24 sm:w-24'
    : isCompact
      ? 'h-8 w-8'
      : 'h-9 w-9 sm:h-10 sm:w-10';

  return (
    <div
      className={`relative inline-flex items-center ${
        isIntro ? 'flex-col gap-5 text-center' : 'gap-2.5 sm:gap-3'
      } select-none`}
    >
      {/* Bespoke Flame + Clay Tandoor Emblem */}
      <motion.div
        initial={isIntro ? {scale: 0.65, opacity: 0, rotateY: -28} : false}
        animate={
          isIntro
            ? {scale: 1, opacity: 1, rotateY: 0}
            : animated
              ? {rotateY: [0, 8, 0]}
              : undefined
        }
        transition={
          isIntro
            ? {duration: 0.9, ease: [0.16, 1, 0.3, 1]}
            : {duration: 6, repeat: Infinity, ease: 'easeInOut'}
        }
        style={{transformStyle: 'preserve-3d'}}
        className={`relative flex shrink-0 items-center justify-center rounded-xl border border-[#D9AD55]/40 bg-gradient-to-br from-[#241810] via-[#15100C] to-[#080604] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_0_28px_rgba(217,173,85,0.22)] ${emblemSize}`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-[76%] w-[76%] ${
            isIntro || animated ? 'animate-flame-subtle' : ''
          }`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`tandoor-gold-${variant}`}
              x1="12"
              y1="8"
              x2="52"
              y2="58"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF1C1" />
              <stop offset="50%" stopColor="#D9AD55" />
              <stop offset="100%" stopColor="#9E7324" />
            </linearGradient>
            <linearGradient
              id={`tandoor-fire-${variant}`}
              x1="32"
              y1="10"
              x2="32"
              y2="46"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FF7A3D" />
              <stop offset="65%" stopColor="#E51B16" />
              <stop offset="100%" stopColor="#990C09" />
            </linearGradient>
          </defs>

          {/* Traditional Clay Tandoor Rim Arch */}
          <path
            d="M16 48C16 40 20 35 20 35H44C44 35 48 40 48 48"
            stroke={`url(#tandoor-gold-${variant})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="rgba(217,173,85,0.09)"
          />
          <path
            d="M14 52H50"
            stroke={`url(#tandoor-gold-${variant})`}
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Outer Fiery Flame */}
          <motion.path
            initial={isIntro ? {pathLength: 0, opacity: 0} : false}
            animate={isIntro ? {pathLength: 1, opacity: 1} : undefined}
            transition={{duration: 0.75, delay: 0.18}}
            d="M32 9C36.5 16.5 44 21.5 44 31C44 37.6 38.6 43 32 43C25.4 43 20 37.6 20 31C20 26.2 22.5 22.1 25.5 19C25.8 22.2 27.6 24.3 29 25C28.5 19.2 30.1 13.4 32 9Z"
            fill={`url(#tandoor-fire-${variant})`}
            stroke={`url(#tandoor-gold-${variant})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Inner Metallic Gold Core Flame */}
          <path
            d="M32 22C34.4 26 37.8 28.8 37.8 33.2C37.8 36.4 35.2 39 32 39C28.8 39 26.2 36.4 26.2 33.2C26.2 30.2 28.6 27 32 22Z"
            fill={`url(#tandoor-gold-${variant})`}
          />
        </svg>
      </motion.div>

      {/* Wordmark with Metallic Gold Light Sweep */}
      <div className="relative overflow-hidden">
        <div
          className={`font-serif font-bold tracking-[0.14em] text-white whitespace-nowrap ${
            isIntro
              ? 'text-2xl sm:text-4xl tracking-[0.2em]'
              : isCompact
                ? 'text-sm tracking-[0.1em]'
                : 'text-[15px] sm:text-lg'
          }`}
        >
          TANDOORI{' '}
          <span className="bg-gradient-to-r from-[#FFF1C1] via-[#D9AD55] to-[#9E7324] bg-clip-text text-transparent">
            RESTAURANT
          </span>
        </div>

        {(isIntro || animated) && (
          <div
            aria-hidden="true"
            className="animate-logo-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFF1C1]/45 to-transparent"
          />
        )}
      </div>
    </div>
  );
}
