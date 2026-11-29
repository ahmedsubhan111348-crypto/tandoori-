import {useEffect, useState} from 'react';
import {Menu, ShoppingBag, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BrandLogo} from './BrandLogo';
import {PakistanFlag, SaudiFlag} from './CountryFlags';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  onOrderNow: () => void;
}

const NAV_LINKS = [
  {id: 'home', label: 'HOME'},
  {id: 'menu', label: 'MENU'},
  {id: 'about', label: 'ABOUT'},
  {id: 'gallery', label: 'GALLERY'},
  {id: 'reservation', label: 'RESERVATION'},
  {id: 'contact', label: 'CONTACT'},
];

export function Navbar({activeSection, cartCount, onOrderNow}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'top-0 px-3 pt-2 sm:px-6 sm:pt-2.5'
            : 'top-12 sm:top-10 px-3 pt-2 sm:px-6 sm:pt-3'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 lg:gap-8 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'glass-nav-scrolled px-4 py-2 sm:px-6 sm:py-2.5'
              : 'glass-nav px-4 py-2.5 sm:px-6 sm:py-3.5'
          }`}
        >
          {/* Zone 1: Custom Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            aria-label="TANDOORI RESTAURANT Home"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9AD55]"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo variant="horizontal" animated />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo variant="compact" animated />
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`group relative py-1.5 text-[12px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9AD55] ${
                    isActive
                      ? 'text-[#D9AD55] drop-shadow-[0_0_10px_rgba(217,173,85,0.48)]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#D9AD55] via-[#FFF1C1] to-[#E51B16] transition-all duration-200 ${
                      isActive
                        ? 'opacity-100 scale-x-100'
                        : 'opacity-0 scale-x-0 group-hover:opacity-75 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-magnetic="true"
              onClick={onOrderNow}
              className="fire-cta hidden sm:inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AD55]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>ORDER NOW</span>
              {cartCount > 0 && (
                <span className="tabular-nums font-bold text-[#FFF1C1]">
                  · {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-white lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AD55]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 bg-[#080604]/88 backdrop-blur-2xl lg:hidden"
          >
            <motion.div
              initial={{y: -18, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: -18, opacity: 0}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="flex h-full flex-col justify-between px-6 pt-6 pb-10"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <BrandLogo variant="compact" animated />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-white cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Compact Mobile Collaboration Strip */}
                <div className="flex items-center justify-center gap-2 rounded-xl border border-[#D9AD55]/25 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#D9AD55] uppercase">
                  <PakistanFlag className="h-3.5 w-5" />
                  <span>PAKISTAN</span>
                  <span aria-hidden="true">×</span>
                  <SaudiFlag className="h-3.5 w-5" />
                  <span>SAUDI ARABIA</span>
                </div>
              </div>

              <nav aria-label="Mobile Navigation" className="my-auto flex flex-col gap-2">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      initial={{opacity: 0, x: -12}}
                      animate={{opacity: 1, x: 0}}
                      transition={{delay: index * 0.04, duration: 0.22}}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.id);
                      }}
                      className={`flex min-h-[50px] items-center justify-between rounded-xl border px-4 py-3 text-base font-semibold tracking-[0.12em] uppercase transition-colors ${
                        isActive
                          ? 'border-[#D9AD55]/45 bg-[#15100C]/90 text-[#D9AD55]'
                          : 'border-white/10 bg-white/[0.03] text-white/90 hover:bg-white/[0.07]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs tracking-[0.2em] text-white/40 tabular-nums">
                        0{index + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOrderNow();
                  }}
                  className="fire-cta flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold tracking-[0.14em] text-white uppercase cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    {cartCount > 0 ? `VIEW ORDER (${cartCount})` : 'ORDER NOW'}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
