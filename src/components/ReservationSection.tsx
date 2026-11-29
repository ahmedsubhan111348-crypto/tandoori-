import {type FormEvent, useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  User,
  Users,
} from 'lucide-react';
import {motion} from 'motion/react';
import {RESTAURANT_INFO} from '../data/restaurantData';

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

interface ConfirmedBooking extends FormState {
  reference: string;
}

const TIME_SLOTS = [
  '12:30 PM',
  '01:30 PM',
  '06:00 PM',
  '07:00 PM',
  '08:00 PM',
  '09:00 PM',
  '10:00 PM',
];

const GUEST_OPTIONS = [
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '8 Guests',
  '10+ Guests (Private)',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    date: getTodayIso(),
    time: '07:00 PM',
    guests: '4 Guests',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !panelRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(panelRef.current, {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: panelRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, panelRef);

    return () => ctx.revert();
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      next.phone = 'Please enter a valid phone number with area code.';
    }
    if (!form.date) {
      next.date = 'Please select your dining date.';
    } else if (form.date < getTodayIso()) {
      next.date = 'Reservation date cannot be in the past.';
    }
    if (!form.time) {
      next.time = 'Please choose an evening or lunch seating time.';
    }
    if (!form.guests) {
      next.guests = 'Please select the number of guests.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const code = `TR-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmed({...form, reference: code});
  };

  const whatsappBookingHref = confirmed
    ? `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Hello TANDOORI RESTAURANT, I just reserved a table (${confirmed.reference}):\nName: ${confirmed.name}\nPhone: ${confirmed.phone}\nDate: ${confirmed.date}\nTime: ${confirmed.time}\nParty: ${confirmed.guests}`,
      )}`
    : '#';

  return (
    <section
      id="reservation"
      className="relative overflow-hidden bg-[#080604] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-[420px] w-[420px] rounded-full bg-[#E51B16]/14 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-10 h-[360px] w-[360px] rounded-full bg-[#F4B942]/11 blur-[140px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div
          ref={panelRef}
          className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12"
        >
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#F4B942] uppercase">
              Private Tables &amp; Family Evenings
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-white [text-wrap:balance]">
              Reserve Your <span className="text-[#F4B942]">Evening Table</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-white/72">
              Book your candlelit booth or chef-side clay kitchen seating in
              seconds. Instant confirmation with zero booking fees.
            </p>
          </div>

          {confirmed ? (
            <motion.div
              initial={{opacity: 0, scale: 0.98}}
              animate={{opacity: 1, scale: 1}}
              className="mt-8 rounded-2xl border border-[#F4B942]/35 bg-white/[0.04] p-6 sm:p-8"
            >
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F4B942]/40 bg-[#F4B942]/15 text-[#F4B942]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#F4B942] uppercase">
                  Reservation Confirmed ·{' '}
                  <span className="tabular-nums">{confirmed.reference}</span>
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-bold text-white">
                  We Look Forward to Welcoming You, {confirmed.name}
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 border-y border-white/10 py-5 sm:grid-cols-4 text-center sm:text-left">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
                    Date
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white tabular-nums">
                    {confirmed.date}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
                    Time
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white tabular-nums">
                    {confirmed.time}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
                    Party Size
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {confirmed.guests}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-white/50 uppercase">
                    Contact
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white tabular-nums">
                    {confirmed.phone}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={whatsappBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic="true"
                  className="fire-cta inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Pass to WhatsApp</span>
                </a>
                <button
                  type="button"
                  data-magnetic="true"
                  onClick={() => setConfirmed(null)}
                  className="glass-button inline-flex min-h-[46px] items-center justify-center rounded-xl px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase whitespace-nowrap cursor-pointer"
                >
                  Modify Reservation
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="res-name"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-white/80 uppercase"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#F4B942]/80" />
                    <input
                      id="res-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({...form, name: e.target.value});
                        if (errors.name) setErrors({...errors, name: undefined});
                      }}
                      placeholder="e.g. Aarav Kapoor"
                      aria-invalid={Boolean(errors.name)}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pr-4 pl-11 text-sm text-white placeholder:text-white/35 focus:border-[#F4B942] focus:bg-white/[0.07] focus:outline-none"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff736d]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="res-phone"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-white/80 uppercase"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#F4B942]/80" />
                    <input
                      id="res-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({...form, phone: e.target.value});
                        if (errors.phone) setErrors({...errors, phone: undefined});
                      }}
                      placeholder="+1 (415) 555-0192"
                      aria-invalid={Boolean(errors.phone)}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pr-4 pl-11 text-sm text-white tabular-nums placeholder:text-white/35 focus:border-[#F4B942] focus:bg-white/[0.07] focus:outline-none"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff736d]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {/* Date */}
                <div>
                  <label
                    htmlFor="res-date"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-white/80 uppercase"
                  >
                    Date
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#F4B942]/80" />
                    <input
                      id="res-date"
                      type="date"
                      min={getTodayIso()}
                      value={form.date}
                      onChange={(e) => {
                        setForm({...form, date: e.target.value});
                        if (errors.date) setErrors({...errors, date: undefined});
                      }}
                      aria-invalid={Boolean(errors.date)}
                      className="min-h-[48px] w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pr-4 pl-11 text-sm text-white tabular-nums [color-scheme:dark] focus:border-[#F4B942] focus:bg-white/[0.07] focus:outline-none"
                    />
                  </div>
                  {errors.date && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff736d]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                {/* Time */}
                <div>
                  <label
                    htmlFor="res-time"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-white/80 uppercase"
                  >
                    Time
                  </label>
                  <div className="relative">
                    <Clock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#F4B942]/80" />
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => setForm({...form, time: e.target.value})}
                      className="min-h-[48px] w-full appearance-none rounded-xl border border-white/15 bg-[#120b08] py-3 pr-4 pl-11 text-sm text-white tabular-nums focus:border-[#F4B942] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guests */}
                <div>
                  <label
                    htmlFor="res-guests"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-white/80 uppercase"
                  >
                    Guests
                  </label>
                  <div className="relative">
                    <Users className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#F4B942]/80" />
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setForm({...form, guests: e.target.value})}
                      className="min-h-[48px] w-full appearance-none rounded-xl border border-white/15 bg-[#120b08] py-3 pr-4 pl-11 text-sm text-white focus:border-[#F4B942] focus:outline-none"
                    >
                      {GUEST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  data-magnetic="true"
                  className="fire-cta flex min-h-[52px] w-full items-center justify-center rounded-xl px-8 py-4 text-xs sm:text-sm font-bold tracking-[0.16em] text-white uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B942]"
                >
                  RESERVE YOUR TABLE
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
