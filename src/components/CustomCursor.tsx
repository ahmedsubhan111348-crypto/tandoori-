import {useEffect, useRef} from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaQuery.matches || reducedMotion.matches) return;

    document.body.classList.add('custom-cursor-active');

    let mouseX = -120;
    let mouseY = -120;
    let ringX = -120;
    let ringY = -120;
    let trailX = -120;
    let trailY = -120;
    let isHoveringInteractive = false;
    let isHoveringCard = false;
    let activeMagneticEl: HTMLElement | null = null;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, select');
      const card = target?.closest('[data-cursor="card"]');
      const magnetic = target?.closest('[data-magnetic="true"]') as HTMLElement | null;

      isHoveringInteractive = Boolean(interactive);
      isHoveringCard = Boolean(card);

      if (activeMagneticEl && activeMagneticEl !== magnetic) {
        activeMagneticEl.style.transform = '';
      }
      activeMagneticEl = magnetic;

      if (magnetic) {
        const rect = magnetic.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        magnetic.style.transform = `translate3d(${(relX * 0.16).toFixed(1)}px, ${(
          relY * 0.16
        ).toFixed(1)}px, 0) scale(1.02)`;
      }
    };

    const onMouseLeave = () => {
      mouseX = -120;
      mouseY = -120;
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = '';
        activeMagneticEl = null;
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      trailX += (mouseX - trailX) * 0.1;
      trailY += (mouseY - trailY) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${
          isHoveringInteractive ? 0.55 : 1
        })`;
      }

      if (ringRef.current) {
        const scale = isHoveringInteractive ? 1.55 : isHoveringCard ? 1.35 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = isHoveringInteractive
          ? 'rgba(217, 173, 85, 0.9)'
          : 'rgba(217, 173, 85, 0.45)';
      }

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, {passive: true});
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = '';
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] hidden lg:block"
    >
      <div
        ref={trailRef}
        className="fixed top-0 left-0 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(217,173,85,0.16)_0%,rgba(229,27,22,0.06)_45%,transparent_72%)] will-change-transform"
        style={{transform: 'translate3d(-120px, -120px, 0)'}}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border border-[#D9AD55]/45 transition-[border-color] duration-150 will-change-transform"
        style={{transform: 'translate3d(-120px, -120px, 0)'}}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#D9AD55] shadow-[0_0_12px_rgba(217,173,85,0.95)] will-change-transform"
        style={{transform: 'translate3d(-120px, -120px, 0)'}}
      />
    </div>
  );
}
