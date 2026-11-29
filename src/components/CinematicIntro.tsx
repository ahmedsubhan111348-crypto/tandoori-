import {useEffect, useMemo} from 'react';
import {ArrowRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BrandLogo} from './BrandLogo';
import {PakistanFlag, SaudiFlag} from './CountryFlags';

interface CinematicIntroProps {
  visible: boolean;
  onEnter: () => void;
}

export function CinematicIntro({visible, onEnter}: CinematicIntroProps) {
  const particles = useMemo(
    () =>
      Array.from({length: 18}, (_, i) => ({
        id: i,
        left: `${6 + ((i * 37) % 88)}%`,
        bottom: `${8 + ((i * 23) % 45)}%`,
        size: 2 + (i % 3),
        delay: (i % 6) * 0.22,
        duration: 2.6 + (i % 4) * 0.55,
      })),
    [],
  );

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        onEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, onEnter]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{opacity: 1}}
          exit={{opacity: 0, scale: 1.02}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Tandoori Restaurant — Pakistan x Saudi Arabia"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-between overflow-hidden bg-[#080604] px-6 py-8 sm:py-12"
        >
          {/* Ambient Smoke & Fire Backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,27,22,0.22)_0%,rgba(217,173,85,0.14)_38%,transparent_70%)] blur-[85px]"
          />
          <div
            aria-hidden="true"
            className="animate-smoke-slow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06),transparent_55%)]"
          />

          {/* Golden Ember Particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{opacity: 0, y: 14}}
                animate={{
                  opacity: [0, 0.85, 0],
                  y: [-10, -88],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                style={{
                  left: p.left,
                  bottom: p.bottom,
                  width: p.size,
                  height: p.size,
                }}
                className="absolute rounded-full bg-gradient-to-t from-[#E51B16] to-[#D9AD55] shadow-[0_0_8px_#D9AD55]"
              />
            ))}
          </div>

          {/* Top Skip Control */}
          <div className="relative z-10 flex w-full max-w-6xl justify-end">
            <button
              type="button"
              onClick={onEnter}
              className="text-xs font-semibold tracking-[0.2em] text-white/55 uppercase transition-colors hover:text-[#D9AD55] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9AD55]"
            >
              Skip Intro
            </button>
          </div>

          {/* Centerpiece Animated Logo + Pakistan x Saudi Arabia Collaboration */}
          <div className="relative z-10 my-auto flex flex-col items-center text-center">
            <BrandLogo variant="intro" animated />

            <motion.div
              initial={{scaleX: 0, opacity: 0}}
              animate={{scaleX: 1, opacity: 1}}
              transition={{duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 h-[1px] w-56 bg-gradient-to-r from-transparent via-[#D9AD55] to-transparent"
            />

            {/* Pakistan x Saudi Arabia Collaboration Beneath Logo */}
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 flex items-center gap-3 text-xs sm:text-sm font-bold tracking-[0.22em] text-white uppercase"
            >
              <span className="inline-flex items-center gap-2">
                <PakistanFlag className="h-4 w-6" />
                <span>PAKISTAN</span>
              </span>
              <span className="font-serif text-base text-[#D9AD55]" aria-hidden="true">
                ×
              </span>
              <span className="inline-flex items-center gap-2">
                <SaudiFlag className="h-4 w-6" />
                <span>SAUDI ARABIA</span>
              </span>
            </motion.div>

            <motion.p
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.85, ease: [0.16, 1, 0.3, 1]}}
              className="mt-2.5 text-[11px] sm:text-xs font-medium tracking-[0.28em] text-[#D9AD55] uppercase"
            >
              UNITED BY TRADITION. CONNECTED BY TASTE.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.6, delay: 1.05, ease: [0.16, 1, 0.3, 1]}}
              className="mt-9"
            >
              <button
                type="button"
                data-magnetic="true"
                onClick={onEnter}
                className="fire-cta inline-flex min-h-[52px] items-center gap-3 rounded-xl px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.18em] text-white uppercase cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AD55]"
              >
                <span>ENTER WEBSITE</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>

          <motion.p
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.85}}
            className="relative z-10 text-[11px] font-medium tracking-[0.22em] text-white/45 uppercase"
          >
            International Luxury Clay-Oven Dining
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
