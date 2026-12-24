import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { CartItem } from '../data/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  promoCode,
  onApplyPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedCheckout,
}) => {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const isPromoValid = promoCode.toUpperCase() === 'Shipping20';
  const discount = isPromoValid ? Math.round(subtotal * 0.2) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoError('');
      return;
    }
    if (cleaned === 'Shipping20') {
      onApplyPromo(cleaned);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try Shipping20 for 20% off.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#080A10] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-sky-400" />
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
              Deployment Cart
            </h2>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
              {items.reduce((acc, i) => acc + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-500">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-white">Your CloudX cart is empty</p>
              <p className="mt-1 max-w-xs text-xs text-zinc-400">
                Add an Edge Node X1, a SaaS cluster plan, or a 100M Token Pack to begin checkout.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
              >
                Browse Solutions
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartId}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] text-sky-400">{item.sku}</div>
                    <h3 className="text-sm font-semibold text-white">{item.name}</h3>
                    {item.configSummary && (
                      <p className="mt-1 text-[11px] text-zinc-400 leading-snug">
                        {item.configSummary}
                      </p>
                    )}
                    <div className="mt-1 font-mono text-[11px] text-zinc-500">
                      {item.billingLabel}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.cartId)}
                    aria-label={`Remove ${item.name}`}
                    className="text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                  <div className="inline-flex items-center rounded-lg border border-white/10 bg-black/40">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cartId, -1)}
                      aria-label="Decrease quantity"
                      className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 font-mono text-xs font-semibold text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.cartId, 1)}
                      aria-label="Increase quantity"
                      className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="font-mono text-sm font-bold text-white">
                    ${(item.unitPrice * item.quantity).toLocaleString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Promo */}
        {items.length > 0 && (
          <div className="border-t border-white/10 bg-[#05060B] px-6 py-5 space-y-4">
            <form onSubmit={handleApplyPromo} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (Shipping20)"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] pl-8 pr-3 py-2 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-sky-400/50 focus:outline-none uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[11px] text-rose-400">{promoError}</p>}
              {isPromoValid && (
                <p className="text-[11px] text-emerald-400 font-mono">
                  Code Shipping20 applied — 20% discount active!
                </p>
              )}
            </form>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="font-mono text-zinc-200">${subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo Discount (20%)</span>
                  <span className="font-mono">-${discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>Express Insured Shipping / Cloud Provision</span>
                <span className="font-mono text-emerald-400">FREE</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 text-sm font-bold text-white">
                <span>Estimated Total</span>
                <span className="font-mono text-lg text-sky-300">${total.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 py-3.5 px-5 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.28)] hover:brightness-110 transition-all cursor-pointer"
            >
              Proceed to Express Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
