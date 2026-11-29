import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {GALLERY_ITEMS} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export function GallerySection() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-word', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.gallery-card', {
        y: 34,
        scale: 0.97,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx]);

  const activeItem = selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] : null;

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-[#17110D]/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#F4B942] uppercase">
              Atmosphere &amp; Culinary Craft
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-white [text-wrap:balance]">
              <span className="gallery-word inline-block mr-[0.26em]">Inside</span>
              <span className="gallery-word inline-block mr-[0.26em] text-[#F4B942]">The</span>
              <span className="gallery-word inline-block mr-[0.26em] text-[#F4B942]">Clay</span>
              <span className="gallery-word inline-block text-[#F4B942]">Kitchen</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/72">
            From roaring charcoal tandoors to candlelit family tables, step inside
            our dining room and kitchen craft.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="gallery-grid grid grid-cols-1 gap-5 md:grid-cols-12">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-cursor="card"
              onClick={() =>
                setSelectedIdx(GALLERY_ITEMS.findIndex((g) => g.id === item.id))
              }
              className={`gallery-card glass-panel group relative overflow-hidden rounded-2xl text-left cursor-pointer hover:border-[#F4B942]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B942] ${item.spanClass}`}
            >
              <ResilientImage
                src={item.image}
                alt={`${item.title} — ${item.category}`}
                fallbackTitle={item.title}
                className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06] ${
                  item.imageClassName || 'object-center'
                }`}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080604]/90 via-[#080604]/30 to-transparent transition-opacity duration-300"
              />

              <span
                aria-hidden="true"
                className="glass-button absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl text-white/85 opacity-0 transition-all duration-200 group-hover:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4B942] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-serif text-lg sm:text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 max-w-md text-xs sm:text-sm text-white/75 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cinematic Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIdx !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.22}}
            onClick={() => setSelectedIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080604]/92 p-4 sm:p-8 backdrop-blur-2xl"
          >
            <motion.div
              initial={{scale: 0.96, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              exit={{scale: 0.96, opacity: 0}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-3xl p-2.5 sm:p-3"
            >
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close gallery lightbox"
                className="glass-button absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#080604]">
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  fallbackTitle={activeItem.title}
                  className={`h-full w-full object-cover ${
                    activeItem.imageClassName || 'object-center'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080604]/85 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-col gap-4 px-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4B942] uppercase">
                    {activeItem.category} ·{' '}
                    <span className="tabular-nums">
                      0{selectedIdx + 1} / 0{GALLERY_ITEMS.length}
                    </span>
                  </p>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx(
                        (selectedIdx - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length,
                      )
                    }
                    aria-label="Previous gallery photo"
                    className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-white cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx((selectedIdx + 1) % GALLERY_ITEMS.length)
                    }
                    aria-label="Next gallery photo"
                    className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-white cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
