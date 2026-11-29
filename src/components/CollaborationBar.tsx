import {motion} from 'motion/react';
import {PakistanFlag, SaudiFlag} from './CountryFlags';

export function CollaborationBar() {
  return (
    <motion.div
      initial={{opacity: 0, y: -10}}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
      className="relative z-30 overflow-hidden border-b border-[#D9AD55]/25 bg-gradient-to-r from-[#080604] via-[#15100C] to-[#080604]"
    >
      {/* Subtle Animated Golden Light Sweep */}
      <div
        aria-hidden="true"
        className="animate-logo-sweep pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-[#D9AD55]/14 to-transparent"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center gap-0.5 px-4 py-2 text-center sm:flex-row sm:gap-4 sm:py-2">
        <div className="flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-xs font-bold tracking-[0.2em] text-white uppercase">
          {/* Animated Gold Collaboration Crest */}
          <motion.svg
            viewBox="0 0 16 16"
            className="hidden sm:inline-block h-3.5 w-3.5 text-[#D9AD55]"
            animate={{rotate: 360}}
            transition={{duration: 24, repeat: Infinity, ease: 'linear'}}
            aria-hidden="true"
          >
            <path
              d="M8 0.5L9.8 6.2L15.5 8L9.8 9.8L8 15.5L6.2 9.8L0.5 8L6.2 6.2L8 0.5Z"
              fill="currentColor"
            />
          </motion.svg>

          <span className="inline-flex items-center gap-1.5">
            <PakistanFlag className="h-3.5 w-5 sm:h-4 sm:w-6" />
            <span>PAKISTAN</span>
          </span>

          <span className="font-serif text-sm font-bold text-[#D9AD55]" aria-hidden="true">
            ×
          </span>

          <span className="inline-flex items-center gap-1.5">
            <SaudiFlag className="h-3.5 w-5 sm:h-4 sm:w-6" />
            <span>SAUDI ARABIA</span>
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:inline-block h-3 w-[1px] bg-[#D9AD55]/35"
        />

        <p className="text-[9.5px] sm:text-[11px] font-medium tracking-[0.22em] text-[#D9AD55] uppercase">
          UNITED BY TRADITION. CONNECTED BY TASTE.
        </p>
      </div>
    </motion.div>
  );
}
