import {type MouseEvent, useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Check, Minus, Plus, ShoppingBag, Star} from 'lucide-react';
import {MENU_ITEMS, type MenuItem} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface MenuSectionProps {
  cart: Record<string, CartEntry>;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onOpenCart: () => void;
}

const CATEGORIES = ['All Dishes', 'Clay Tandoor', 'Platters', 'Royal Dum'] as const;

function FoodCard({
  item,
  cartQty,
  justAdded,
  onAdd,
  onUpdateQuantity,
  onOpenCart,
}: {
  item: MenuItem;
  cartQty: number;
  justAdded: boolean;
  onAdd: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onOpenCart: () => void;
}) {
  const [tilt, setTilt] = useState({rotateX: 0, rotateY: 0, mx: 50, my: 50});

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: Number((-(y - 0.5) * 6).toFixed(2)),
      rotateY: Number(((x - 0.5) * 6).toFixed(2)),
      mx: Math.round(x * 100),
      my: Math.round(y * 100),
    });
  };

  const resetTilt = () => setTilt({rotateX: 0, rotateY: 0, mx: 50, my: 50});

  return (
    <article
      data-cursor="card"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="menu-card glass-panel group relative flex flex-col overflow-hidden rounded-2xl hover:border-[#F4B942]/45 hover:shadow-[0_26px_64px_-14px_rgba(244,185,66,0.22)]"
    >
      {/* Cursor-Following Gold Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(244,185,66,0.14), transparent 70%)`,
        }}
      />

      {/* 4:3 Food Photography */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120b08]">
        <ResilientImage
          src={item.image}
          alt={`${item.name} — ${item.spiceNote}`}
          fallbackTitle={item.name}
          className={
            item.imageClassName
              ? `h-full w-full object-cover transition-transform duration-600 ${item.imageClassName}`
              : 'h-full w-full object-cover object-center transition-transform duration-600 group-hover:scale-[1.07]'
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110b08] via-transparent to-black/20"
        />
      </div>

      {/* Card Body */}
      <div className="relative z-20 flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-white/65">
            <span className="font-medium tracking-[0.12em] text-[#F4B942] uppercase truncate">
              {item.spiceNote}
            </span>
            <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-white tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#F4B942] text-[#F4B942]" />
              {item.rating.toFixed(1)}
              <span className="text-white/45 font-normal">
                ({item.reviewCount})
              </span>
            </span>
          </div>

          <div className="mt-2.5 flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-xl sm:text-[22px] font-bold text-white transition-transform duration-300 group-hover:translate-x-0.5">
              {item.name}
            </h3>
            <span className="font-serif text-xl font-bold text-[#F4B942] tabular-nums shrink-0">
              ${item.price.toFixed(2)}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-white/74">
            {item.description}
          </p>
        </div>

        {/* Interactive Cart / Order Controls */}
        <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-white/10">
          {cartQty > 0 ? (
            <div className="flex w-full items-center justify-between gap-3">
              <div className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.04] p-1">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, -1)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/85 hover:bg-white/10 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[2.25rem] text-center text-sm font-bold text-white tabular-nums">
                  {cartQty}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, 1)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/85 hover:bg-white/10 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                data-magnetic="true"
                onClick={onOpenCart}
                className="fire-cta inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Order ({cartQty})</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              data-magnetic="true"
              onClick={() => onAdd(item)}
              className="fire-cta inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase whitespace-nowrap cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B942]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 text-[#F4B942]" />
                  <span>Added to Order</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Order Dish</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function MenuSection({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>('All Dishes');
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.menu-word', {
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

      gsap.from('.menu-card', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.menu-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredItems =
    activeCategory === 'All Dishes'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const totalCartItems = Object.values(cart).reduce(
    (sum, entry) => sum + entry.quantity,
    0,
  );

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setRecentlyAdded(item.id);
    window.setTimeout(() => {
      setRecentlyAdded((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section ref={sectionRef} id="menu" className="relative bg-[#080604] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 h-[460px] w-[460px] rounded-full bg-[#E51B16]/11 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Segmented Control */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#F4B942] uppercase">
              Curated By Our Master Ustads
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-white [text-wrap:balance]">
              <span className="menu-word inline-block mr-[0.26em]">Signature</span>
              <span className="menu-word inline-block mr-[0.26em] text-[#F4B942]">Tandoori</span>
              <span className="menu-word inline-block text-[#F4B942]">Menu</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter menu dishes by category"
              className="glass-panel inline-flex flex-wrap items-center gap-1 rounded-xl p-1"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4B942] ${
                      isSelected
                        ? 'bg-[#E51B16] text-white shadow-[0_6px_18px_rgba(229,27,22,0.45)]'
                        : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {totalCartItems > 0 && (
              <button
                type="button"
                data-magnetic="true"
                onClick={onOpenCart}
                className="glass-button inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold tracking-wider text-[#F4B942] uppercase whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="tabular-nums">View Order ({totalCartItems})</span>
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Luxury Glass Food Grid */}
        <div className="menu-grid mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredItems.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              cartQty={cart[item.id]?.quantity || 0}
              justAdded={recentlyAdded === item.id}
              onAdd={handleAdd}
              onUpdateQuantity={onUpdateQuantity}
              onOpenCart={onOpenCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
