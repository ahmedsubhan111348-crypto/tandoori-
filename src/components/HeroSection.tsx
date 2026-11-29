import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowRight, Play} from 'lucide-react';
import {motion} from 'motion/react';
import {IMAGES} from '../data/restaurantData';
import {PakistanFlag, SaudiFlag} from './CountryFlags';
import {ResilientImage} from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreMenu: () => void;
  onWatchStory: () => void;
}

const CRAFT_METRICS = [
  {label: 'International Union', value: 'Pakistan × Saudi Arabia'},
  {label: 'Clay Tandoor Heat', value: '480°C Live Charcoal'},
  {label: 'Spice Infusion', value: '24-Hour Heritage Marinade'},
  {label: 'Hospitality Standard', value: 'Royal Majlis Service'},
];

export function HeroSection({onExploreMenu, onWatchStory}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const mediaColRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (textColRef.current) {
        gsap.to(textColRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }

      if (mediaColRef.current) {
        gsap.to(mediaColRef.current, {
          y: 36,
          scale: 0.97,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (crestRef.current) {
        gsap.to(crestRef.current, {
          rotation: 45,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden bg-[#080604] pt-28 pb-14 sm:pt-32 sm:pb-20 lg:min-h-[calc(100vh-40px)] lg:flex lg:flex-col lg:justify-center"
    >
      {/* Atmospheric Ember & Metallic Gold Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full bg-[#E51B16]/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 h-[520px] w-[520px] rounded-full bg-[#D9AD55]/14 blur-[150px]"
      />

      {/* Subtle Scroll-Rotating Geometric Brass Crest */}
      <svg
        ref={crestRef}
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-24 top-20 h-[340px] w-[340px] opacity-[0.06] text-[#D9AD55]"
      >
        <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <rect x="36" y="36" width="128" height="128" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect
          x="36"
          y="36"
          width="128"
          height="128"
          transform="rotate(45 100 100)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Collaboration Marker, Hero Display Typography & CTAs */}
          <motion.div
            ref={textColRef}
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-6 lg:py-4 will-change-transform"
          >
            <div className="mb-4 inline-flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#D9AD55] uppercase">
              <PakistanFlag className="h-4 w-6" />
              <span>PAKISTAN</span>
              <span aria-hidden="true" className="text-white/60">
                ×
              </span>
              <span>SAUDI ARABIA</span>
              <SaudiFlag className="h-4 w-6" />
            </div>

            <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.75rem)] font-bold leading-[1.03] tracking-tight text-white [text-wrap:balance]">
              THE ART OF
              <span className="block mt-1">
                AUTHENTIC{' '}
                <span className="font-extrabold bg-gradient-to-r from-[#FFF1C1] via-[#D9AD55] to-[#9E7324] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(217,173,85,0.28)]">
                  TANDOORI
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-white/80 tracking-[0.01em]">
              Bringing together the rich culinary heritage of Pakistan and the
              warm hospitality of Saudi Arabia. Discover authentic flavors,
              traditional recipes and an unforgettable dining experience.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <button
                type="button"
                data-magnetic="true"
                onClick={onExploreMenu}
                className="fire-cta inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-xs sm:text-[13px] font-bold tracking-[0.16em] text-white uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AD55]"
              >
                <span>EXPLORE OUR MENU</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                data-magnetic="true"
                onClick={onWatchStory}
                className="glass-button inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AD55]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D9AD55]/50 bg-[#D9AD55]/15 text-[#D9AD55]">
                  <Play className="h-3 w-3 fill-current ml-0.5" />
                </span>
                <span>DISCOVER OUR STORY</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Floating 3D Cinematic Tandoor & Charcoal Platter */}
          <motion.div
            ref={mediaColRef}
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="relative flex lg:col-span-6 will-change-transform"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#E51B16]/28 via-[#D9AD55]/18 to-transparent blur-2xl"
            />

            <motion.div
              animate={{
                y: [0, -7, 0],
                rotateX: [0, 1.4, 0],
                rotateY: [0, -1.6, 0],
              }}
              transition={{duration: 7.5, repeat: Infinity, ease: 'easeInOut'}}
              style={{transformPerspective: 1100}}
              data-cursor="card"
              className="glass-panel relative w-full overflow-hidden rounded-3xl p-2 sm:p-2.5"
            >
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[470px] w-full overflow-hidden rounded-[18px]">
                <ResilientImage
                  src={IMAGES.heroFeast}
                  alt="Tandoori chicken, chicken tikka, and seekh kebabs beside a traditional clay oven with live flames and natural smoke"
                  loading="eager"
                  fallbackTitle="The Art of Authentic Tandoori"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
                />

                <div
                  aria-hidden="true"
                  className="animate-smoke-slow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(255,255,255,0.18),transparent_48%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080604]/85 via-[#080604]/20 to-transparent"
                />

                <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5 flex flex-wrap items-end justify-between gap-3">
                  <div className="glass-nav rounded-xl px-4 py-2.5">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D9AD55] uppercase">
                      Traditional Clay Tandoor
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-white">
                      Tandoori Chicken · Chicken Tikka · Seekh Kebab
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Glass Hospitality Craft Strip */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
          className="glass-panel mt-10 grid grid-cols-2 divide-y divide-white/10 sm:divide-y-0 sm:divide-x lg:grid-cols-4 rounded-2xl"
        >
          {CRAFT_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D9AD55]/90 uppercase">
                {metric.label}
              </p>
              <p className="mt-1 font-serif text-sm sm:text-base font-semibold text-white">
                {metric.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
