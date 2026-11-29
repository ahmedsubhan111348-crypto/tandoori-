import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {IMAGES} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

const HERITAGE_PILLARS = [
  {
    title: 'Hand-Built Clay Tandoors',
    detail:
      'Seasoned with mustard oil and spinach leaves, burning white-oak charcoal at 480°C to lock natural juices inside.',
  },
  {
    title: '24-Hour Whole Spice Marinades',
    detail:
      'Stone-ground Kashmiri chili, roasted cumin, green cardamom, and strained yogurt steeped overnight for deep tenderness.',
  },
  {
    title: 'Intimate Private & Family Dining',
    detail:
      'Warm brass architectural screens, candlelit stone tables, and attentive service curated for families and celebrations.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-word', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.055,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.about-gold-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.about-pillar', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-pillars-list',
          start: 'top 84%',
          once: true,
        },
      });

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          {clipPath: 'inset(0 100% 0 0 round 18px)'},
          {
            clipPath: 'inset(0 0% 0 0 round 18px)',
            duration: 1.05,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        );

        gsap.to('.about-parallax-img', {
          y: -26,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const lineOne = ['MORE', 'THAN', 'FOOD.'];
  const lineTwo = ["IT'S", 'A', 'TRADITION.'];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#17110D]/60 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#F4B942]/9 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Luxury Interior Photo with GSAP Mask Reveal & Parallax */}
          <div className="flex lg:col-span-6">
            <div className="glass-panel relative w-full overflow-hidden rounded-3xl p-2.5">
              <div
                ref={imageWrapRef}
                className="relative h-full min-h-[320px] sm:min-h-[430px] overflow-hidden rounded-[18px]"
              >
                <ResilientImage
                  src={IMAGES.interior}
                  alt="Luxury dark candlelit interior of Tandoori Restaurant with brushed brass screens, family dining tables, and glowing open clay tandoor kitchen"
                  fallbackTitle="Tandoori Restaurant Dining Room"
                  className="about-parallax-img h-full w-full object-cover object-center will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080604]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 flex items-end justify-between gap-4">
                  <div className="glass-nav rounded-xl px-4 py-3">
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D9AD55] uppercase">
                      Riyadh Flagship · Olaya Boulevard
                    </p>
                    <p className="mt-0.5 font-serif text-sm sm:text-base font-semibold text-white">
                      Open Clay Kitchen · Royal Majlis Booths
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Word-by-Word Heading Reveal & Glass Heritage Cards */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="about-gold-line h-[1px] w-14 bg-gradient-to-r from-[#F4B942] to-transparent" />
              <p className="text-xs font-semibold tracking-[0.24em] text-[#F4B942] uppercase">
                Our Culinary Heritage
              </p>
            </div>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] text-white [text-wrap:balance]">
              <span className="block">
                {lineOne.map((word) => (
                  <span key={word} className="about-word inline-block mr-[0.26em]">
                    {word}
                  </span>
                ))}
              </span>
              <span className="block bg-gradient-to-r from-[#FFF0BA] via-[#F4B942] to-[#C88412] bg-clip-text text-transparent">
                {lineTwo.map((word) => (
                  <span key={word} className="about-word inline-block mr-[0.26em]">
                    {word}
                  </span>
                ))}
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-white/78">
              Born from royal frontier kitchens and elevated for modern fine dining,
              TANDOORI RESTAURANT honours centuries-old clay-oven mastery. Every
              skewer is kissed by natural charcoal smoke, gilded with saffron butter,
              and served in an atmosphere of quiet architectural luxury.
            </p>

            <div className="about-pillars-list mt-8 space-y-3.5">
              {HERITAGE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  data-cursor="card"
                  className="about-pillar glass-panel rounded-2xl px-5 py-4 transition-colors duration-200 hover:border-[#F4B942]/35"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <span className="text-xs font-semibold tracking-[0.16em] text-[#F4B942]/80 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
