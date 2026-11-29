import {useEffect} from 'react';
import {Flame, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {IMAGES} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

interface StoryModalProps {
  open: boolean;
  onClose: () => void;
  onBookTable: () => void;
}

const STORY_CHAPTERS = [
  {
    step: '01',
    title: 'The Living Clay Tandoor',
    text: 'Every morning at 7:00 AM, our seasoned clay ovens are stoked with white-oak charcoal until the inner walls glow at 480°C.',
  },
  {
    step: '02',
    title: 'Whole Spices Roasted by Hand',
    text: 'Kashmiri saffron, black cardamom, roasted cumin, and cold-pressed mustard oil are ground fresh daily before a 24-hour marinade.',
  },
  {
    step: '03',
    title: 'Served in Candlelit Warmth',
    text: 'Skewers arrive sizzling from the embers directly to obsidian stone tables, uniting royal heritage with contemporary hospitality.',
  },
];

export function StoryModal({open, onClose, onBookTable}: StoryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Our Culinary Story"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090604]/85 p-4 sm:p-6 backdrop-blur-2xl"
        >
          <motion.div
            initial={{scale: 0.96, opacity: 0, y: 12}}
            animate={{scale: 1, opacity: 1, y: 0}}
            exit={{scale: 0.96, opacity: 0, y: 12}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-3xl overflow-hidden rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close story modal"
              className="glass-button absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/8] w-full overflow-hidden">
              <ResilientImage
                src={IMAGES.interior}
                alt="Inside Tandoori Restaurant open clay kitchen and luxury dining hall"
                fallbackTitle="Our Culinary Story"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0907] via-[#0e0907]/45 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#D9AD55] uppercase">
                  <Flame className="h-3.5 w-3.5" />
                  <span>Heritage &amp; Craft</span>
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-white">
                  Three Generations of <span className="text-[#D9AD55]">Fire &amp; Spice</span>
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {STORY_CHAPTERS.map((chapter) => (
                  <div
                    key={chapter.step}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <p className="font-serif text-lg font-bold text-[#D9AD55] tabular-nums">
                      {chapter.step}
                    </p>
                    <h4 className="mt-1.5 font-serif text-base font-semibold text-white">
                      {chapter.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                      {chapter.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 pt-5">
                <p className="text-xs sm:text-sm text-white/70">
                  Experience the open tandoor kitchen live this evening.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookTable();
                  }}
                  className="fire-cta inline-flex min-h-[44px] items-center justify-center rounded-xl px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase whitespace-nowrap cursor-pointer"
                >
                  Reserve Your Table
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
