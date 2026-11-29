import {type MouseEvent, useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {FEATURES, type FeatureItem} from '../data/restaurantData';
import {FeatureEmblem} from './FeatureEmblems';

gsap.registerPlugin(ScrollTrigger);

function FeatureTiltCard({feature}: {feature: FeatureItem}) {
  const [tilt, setTilt] = useState({rotateX: 0, rotateY: 0, mx: 50, my: 50});

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: Number((-(y - 0.5) * 8).toFixed(2)),
      rotateY: Number(((x - 0.5) * 8).toFixed(2)),
      mx: Math.round(x * 100),
      my: Math.round(y * 100),
    });
  };

  const resetTilt = () => setTilt({rotateX: 0, rotateY: 0, mx: 50, my: 50});

  return (
    <div
      data-cursor="card"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="feature-card glass-panel group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 hover:border-[#F4B942]/40 hover:shadow-[0_24px_60px_-14px_rgba(244,185,66,0.2)]"
    >
      {/* Cursor-Following Gold Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, rgba(244,185,66,0.14), transparent 70%)`,
        }}
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <FeatureEmblem type={feature.emblem} />
          <span className="font-serif text-xl font-bold tracking-wider text-[#F4B942]/85 tabular-nums">
            {feature.number}
          </span>
        </div>

        <p className="mt-6 text-[11px] font-semibold tracking-[0.2em] text-[#F4B942] uppercase">
          {feature.subtitle}
        </p>
        <h3 className="mt-1.5 font-serif text-xl font-bold text-white">
          {feature.number} — {feature.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/74">
          {feature.description}
        </p>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.feature-word', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.feature-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.feature-card', {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.feature-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headingWords = ['Crafted', 'Around', 'Fire', '&', 'Heritage'];

  return (
    <section ref={sectionRef} className="relative bg-[#080604] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#F4B942] uppercase">
              The Tandoori Standard
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
              {headingWords.map((word, idx) => (
                <span
                  key={word}
                  className={`feature-word inline-block mr-[0.26em] ${
                    idx >= 2 ? 'text-[#F4B942]' : ''
                  }`}
                >
                  {word}
                </span>
              ))}
            </h2>
            <div className="feature-line mt-4 h-[1px] w-36 bg-gradient-to-r from-[#F4B942] via-[#E51B16] to-transparent" />
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/70">
            Four pillars define every service—from raw whole spices roasted at dawn
            to glowing clay ovens calibrated by hand.
          </p>
        </div>

        <div className="feature-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {FEATURES.map((feature) => (
            <FeatureTiltCard key={feature.number} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
