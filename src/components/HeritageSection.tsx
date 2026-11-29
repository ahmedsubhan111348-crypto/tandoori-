import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {IMAGES} from '../data/restaurantData';
import {PakistanFlag, SaudiFlag} from './CountryFlags';
import {ResilientImage} from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export function HeritageSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.heritage-word', {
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

      gsap.from('.heritage-bridge-line', {
        scaleX: 0,
        transformOrigin: 'center center',
        duration: 1.1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: '.heritage-panels',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.heritage-panel', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.heritage-panels',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080604] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9AD55]/8 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.24em] text-[#D9AD55] uppercase">
            <PakistanFlag className="h-3.5 w-5" />
            <span>International Collaboration</span>
            <SaudiFlag className="h-3.5 w-5" />
          </div>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-white [text-wrap:balance]">
            <span className="heritage-word inline-block mr-[0.26em]">TWO</span>
            <span className="heritage-word inline-block mr-[0.26em]">CULTURES.</span>
            <span className="heritage-word inline-block mr-[0.26em] text-[#D9AD55]">ONE</span>
            <span className="heritage-word inline-block text-[#D9AD55]">PASSION.</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
            A cross-border culinary house uniting centuries of Pakistani spice
            craftsmanship with the celebrated warmth of Saudi luxury hospitality.
          </p>
        </div>

        {/* Two Cultural Panels Connected by Animated Golden Line */}
        <div className="heritage-panels relative mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-11 lg:gap-4">
          {/* Panel 1: PAKISTAN */}
          <article
            data-cursor="card"
            className="heritage-panel glass-panel group flex flex-col overflow-hidden rounded-3xl p-2.5 lg:col-span-5 hover:border-[#D9AD55]/45"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#15100C]">
              <ResilientImage
                src={IMAGES.tandooriChicken}
                alt="Pakistani Tandoori Chicken heritage dish with Kashmiri spices and clay oven char"
                fallbackTitle="Pakistan Culinary Heritage"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080604]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-2.5">
                <PakistanFlag className="h-5 w-7" />
                <span className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                  PAKISTAN
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D9AD55] uppercase">
                  Culinary Soul &amp; Spice Mastery
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                  PAKISTAN
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/76">
                  Rich culinary heritage, traditional spices and authentic Tandoori
                  flavors—hand-ground masalas, 24-hour marinades, and roaring clay
                  ovens perfected over generations.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/60">
                <span>Lahore &amp; Peshawar Lineage</span>
                <span className="font-semibold text-[#D9AD55]">01</span>
              </div>
            </div>
          </article>

          {/* Animated Golden Connector Bridge */}
          <div className="flex items-center justify-center lg:col-span-1">
            <div className="relative flex w-full items-center justify-center py-2 lg:py-0">
              <div className="heritage-bridge-line h-[1px] w-full bg-gradient-to-r from-[#D9AD55]/20 via-[#D9AD55] to-[#D9AD55]/20" />
              <div className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD55]/55 bg-[#15100C] shadow-[0_0_24px_rgba(217,173,85,0.35)]">
                <span className="font-serif text-lg font-bold text-[#D9AD55]">
                  ×
                </span>
              </div>
            </div>
          </div>

          {/* Panel 2: SAUDI ARABIA */}
          <article
            data-cursor="card"
            className="heritage-panel glass-panel group flex flex-col overflow-hidden rounded-3xl p-2.5 lg:col-span-5 hover:border-[#D9AD55]/45"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#15100C]">
              <ResilientImage
                src={IMAGES.interior}
                alt="Saudi luxury hospitality dining hall with warm brass screens and candlelit stone tables"
                fallbackTitle="Saudi Luxury Hospitality"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080604]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-2.5">
                <SaudiFlag className="h-5 w-7" />
                <span className="text-xs font-bold tracking-[0.2em] text-white uppercase">
                  SAUDI ARABIA
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D9AD55] uppercase">
                  Majlis Warmth &amp; Fine Dining
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                  SAUDI ARABIA
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/76">
                  Warm hospitality, premium dining culture and unforgettable
                  experiences—intimate candlelit service inspired by generous
                  Arabian majlis traditions.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/60">
                <span>Riyadh &amp; Jeddah Hospitality</span>
                <span className="font-semibold text-[#D9AD55]">02</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
