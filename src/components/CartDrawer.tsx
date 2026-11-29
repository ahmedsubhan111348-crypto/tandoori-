import {useState} from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {type MenuItem, RESTAURANT_INFO} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  cart: Record<string, CartEntry>;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  cart,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  const entries = Object.values(cart);
  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );
  const tax = subtotal * 0.085;
  const total = subtotal + tax;

  const whatsappOrderText = entries
    .map(
      (entry) =>
        `• ${entry.quantity}x ${entry.item.name} ($${(
          entry.item.price * entry.quantity
        ).toFixed(2)})`,
    )
    .join('\n');

  const whatsappHref = `https://wa.me/${
    RESTAURANT_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello TANDOORI RESTAURANT, I would like to place a ${fulfillment} order:\n${whatsappOrderText}\n\nTotal: $${total.toFixed(
      2,
    )}`,
  )}`;

  const handleConfirmOrder = () => {
    const orderNum = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderPlacedId(orderNum);
    onClearCart();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#090604]/75 backdrop-blur-md"
          />

          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            role="dialog"
            aria-modal="true"
            aria-label="Your Tandoori Order"
            className="glass-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/15 bg-[#0e0907]/95"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9AD55]/30 bg-[#D9AD55]/10 text-[#D9AD55]">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">
                    Your Order
                  </h2>
                  <p className="text-xs text-white/60">
                    Fresh from the 480°C Clay Tandoor
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setOrderPlacedId(null);
                  onClose();
                }}
                aria-label="Close order drawer"
                className="glass-button inline-flex h-10 w-10 items-center justify-center rounded-xl text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderPlacedId ? (
                <div className="my-10 rounded-2xl border border-[#D9AD55]/35 bg-white/[0.04] p-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D9AD55]/40 bg-[#D9AD55]/15 text-[#D9AD55]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#D9AD55] uppercase tabular-nums">
                    Order Confirmed · {orderPlacedId}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                    Fired in the Tandoor
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    Our chefs have received your {fulfillment.toLowerCase()} order.
                    Estimated preparation time is 20–25 minutes.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderPlacedId(null);
                      onClose();
                    }}
                    className="glass-button mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase cursor-pointer"
                  >
                    Return to Menu
                  </button>
                </div>
              ) : entries.length === 0 ? (
                <div className="my-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white/40">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-white">
                    Your Table Bag is Empty
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    Explore our clay-oven specialties and add dishes to begin your
                    order.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      document
                        .getElementById('menu')
                        ?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="fire-cta mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl px-6 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase cursor-pointer"
                  >
                    Browse Signature Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Delivery / Pickup Segmented Toggle */}
                  <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
                    {(['Delivery', 'Pickup'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setFulfillment(mode)}
                        className={`min-h-[40px] rounded-lg text-xs font-semibold tracking-wider uppercase cursor-pointer transition-colors ${
                          fulfillment === mode
                            ? 'bg-[#E71912] text-white'
                            : 'text-white/70 hover:text-white'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  {/* Line Items */}
                  <div className="space-y-3 pt-1">
                    {entries.map(({item, quantity}) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#17100C]">
                          <ResilientImage
                            src={item.image}
                            alt={item.name}
                            fallbackTitle={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-serif text-sm font-bold text-white">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-[#D9AD55] tabular-nums">
                            ${(item.price * quantity).toFixed(2)}
                          </p>

                          <div className="mt-2 flex items-center gap-2">
                            <div className="inline-flex items-center rounded-lg border border-white/15 bg-black/30">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label={`Decrease ${item.name}`}
                                className="flex h-7 w-7 items-center justify-center text-white/80 hover:text-white cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[1.5rem] text-center text-xs font-bold text-white tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Increase ${item.name}`}
                                className="flex h-7 w-7 items-center justify-center text-white/80 hover:text-white cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/45 hover:bg-white/10 hover:text-[#ff736d] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals & Checkout CTAs */}
            {entries.length > 0 && !orderPlacedId && (
              <div className="border-t border-white/10 bg-[#090604]/80 px-6 py-5 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white/70">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Estimated Tax (8.5%)</span>
                    <span className="tabular-nums">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2 font-serif text-lg font-bold text-white">
                    <span>Total</span>
                    <span className="text-[#D9AD55] tabular-nums">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="fire-cta flex min-h-[48px] w-full items-center justify-center rounded-xl px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase cursor-pointer"
                  >
                    Place {fulfillment} Order
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-button flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    <span>Order Directly on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
