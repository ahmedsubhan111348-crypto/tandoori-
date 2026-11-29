import {
  ArrowUp,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';
import {BrandLogo} from './BrandLogo';
import {PakistanFlag, SaudiFlag} from './CountryFlags';

const QUICK_LINKS = [
  {id: 'home', label: 'Home'},
  {id: 'menu', label: 'Signature Menu'},
  {id: 'about', label: 'Our Heritage'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'reservation', label: 'Table Reservation'},
];

export function Footer() {
  const whatsappDirectHref = `https://wa.me/${
    RESTAURANT_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    'Hello TANDOORI RESTAURANT (Pakistan x Saudi Arabia), I would like to place an order or inquire about dining.',
  )}`;

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <>
      <footer
        id="contact"
        className="relative border-t border-white/10 bg-[#080604] pt-16 pb-20 sm:pt-20 sm:pb-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Animated Brand Logo, PK x SA Collaboration & WhatsApp / Socials */}
              <div className="lg:col-span-4 space-y-5">
                <a
                  href="#home"
                  aria-label="TANDOORI RESTAURANT Home"
                  className="inline-block"
                >
                  <BrandLogo variant="footer" animated />
                </a>

                <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-[#D9AD55] uppercase">
                  <PakistanFlag className="h-3.5 w-5" />
                  <span>PAKISTAN</span>
                  <span aria-hidden="true" className="text-white/50">
                    ×
                  </span>
                  <SaudiFlag className="h-3.5 w-5" />
                  <span>SAUDI ARABIA</span>
                </div>

                <p className="text-sm leading-relaxed text-white/70">
                  United by Tradition. Connected by Taste. Pakistani clay-oven
                  culinary mastery meets the warm hospitality of Saudi Arabia.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic="true"
                    className="fire-cta inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Order</span>
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-white/80 hover:text-[#D9AD55]"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-white/80 hover:text-[#D9AD55]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>

                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X social profile"
                    className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-xl text-white/80 hover:text-[#D9AD55]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Navigation */}
              <div className="lg:col-span-2">
                <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D9AD55] uppercase">
                  Navigation
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {QUICK_LINKS.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className="text-white/75 transition-colors hover:text-[#D9AD55]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Details & Opening Hours */}
              <div className="lg:col-span-3 space-y-4">
                <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D9AD55] uppercase">
                  Contact &amp; Hours
                </h3>

                <div className="space-y-3 text-sm text-white/78">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9AD55]" />
                    <span>{RESTAURANT_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#D9AD55]" />
                    <a
                      href={`tel:+${RESTAURANT_INFO.phoneRaw}`}
                      className="tabular-nums hover:text-[#D9AD55]"
                    >
                      {RESTAURANT_INFO.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#D9AD55]" />
                    <a
                      href={`mailto:${RESTAURANT_INFO.email}`}
                      className="truncate hover:text-[#D9AD55]"
                    >
                      {RESTAURANT_INFO.email}
                    </a>
                  </p>
                  <div className="flex items-start gap-2.5 pt-1">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D9AD55]" />
                    <div className="space-y-0.5 text-xs sm:text-sm tabular-nums">
                      <p>{RESTAURANT_INFO.hoursWeekday}</p>
                      <p>{RESTAURANT_INFO.hoursWeekend}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Location & Map */}
              <div className="lg:col-span-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D9AD55] uppercase">
                    Location
                  </h3>
                  <a
                    href={RESTAURANT_INFO.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-white/70 hover:text-[#D9AD55]"
                  >
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="mt-3 overflow-hidden rounded-2xl border border-white/15 bg-[#15100C]">
                  <iframe
                    title="TANDOORI RESTAURANT Location Map"
                    src={RESTAURANT_INFO.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-44 w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-85 transition-opacity hover:opacity-100"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Row + Credit + Back To Top */}
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
              <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-3 sm:text-left">
                <p>
                  © {new Date().getFullYear()} TANDOORI RESTAURANT · Pakistan ×
                  Saudi Arabia. All rights reserved.
                </p>
                <span aria-hidden="true" className="hidden sm:inline text-white/30">
                  ·
                </span>
                <p className="font-medium tracking-[0.08em] text-white/75">
                  Created by{' '}
                  <span className="font-semibold text-[#D9AD55]">
                    Fast Target Co
                  </span>
                </p>
              </div>

              <button
                type="button"
                data-magnetic="true"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="glass-button group inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#D9AD55] uppercase cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-1" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Compact WhatsApp Quick-Contact Button */}
      <a
        href={whatsappDirectHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Tandoori Restaurant on WhatsApp"
        className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[#D9AD55]/35 bg-[#15100C]/92 px-4 text-xs font-bold tracking-wider text-white uppercase shadow-[0_12px_30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:hidden"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
