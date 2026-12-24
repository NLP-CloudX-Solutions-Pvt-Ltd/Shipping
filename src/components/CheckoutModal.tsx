import React, { useState } from 'react';
import { X, Lock, CheckCircle2, CreditCard, Building2 } from 'lucide-react';
import { CartItem } from '../data/catalog';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string;
  onClose: () => void;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  promoCode,
  onClose,
  onOrderComplete,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'invoice'>('card');
  const [orderId, setOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = promoCode.toUpperCase() === 'SHIPPING20' ? Math.round(subtotal * 0.2) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `CX-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    onOrderComplete();
  };

  const handleCloseAll = () => {
    setOrderId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="glass-card relative w-full max-w-xl rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleCloseAll}
          aria-label="Close checkout"
          className="absolute top-4 right-4 rounded-lg border border-white/10 p-2 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {orderId ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div className="font-mono text-xs text-sky-400">ORDER CONFIRMED · {orderId}</div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Deployment &amp; Dispatch Initiated
            </h3>
            <p className="mx-auto max-w-md text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Thank you{name ? `, ${name}` : ''}. Your CloudX API credentials and hardware tracking manifest have been queued for <span className="text-zinc-200">{email || 'your inbox'}</span>.
            </p>
            <div className="mx-auto max-w-sm rounded-xl border border-white/10 bg-black/40 p-4 text-left font-mono text-xs space-y-1.5">
              <div className="flex justify-between text-zinc-400">
                <span>Order Reference</span>
                <span className="text-white">{orderId}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Payment Mode</span>
                <span className="text-zinc-200">{paymentMethod === 'card' ? 'Corporate Card' : 'Net-30 PO'}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Demo Total</span>
                <span className="text-emerald-400 font-bold">${total.toLocaleString()}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCloseAll}
              className="mt-4 rounded-xl bg-white px-6 py-2.5 text-xs font-bold text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
                <Lock className="h-3.5 w-3.5" />
                <span>ENCRYPTED EXPRESS CHECKOUT</span>
              </div>
              <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                Complete Your Shipping Order
              </h3>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white focus:border-sky-400/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white focus:border-sky-400/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Organization / Team</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme AI Labs"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white focus:border-sky-400/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-400 mb-1">Shipping / Deployment Region</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="San Francisco, CA / US-East"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white focus:border-sky-400/50 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-400 mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-medium cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-sky-400 bg-sky-500/10 text-white'
                      : 'border-white/10 bg-white/[0.02] text-zinc-400'
                  }`}
                >
                  <CreditCard className="h-4 w-4 text-sky-400" />
                  Card / Apple Pay
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('invoice')}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-medium cursor-pointer ${
                    paymentMethod === 'invoice'
                      ? 'border-sky-400 bg-sky-500/10 text-white'
                      : 'border-white/10 bg-white/[0.02] text-zinc-400'
                  }`}
                >
                  <Building2 className="h-4 w-4 text-indigo-400" />
                  Enterprise Net-30 PO
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/40 p-4 flex items-center justify-between text-xs">
              <span className="text-zinc-400">
                Total ({items.reduce((acc, i) => acc + i.quantity, 0)} items)
              </span>
              <span className="font-mono text-lg font-bold text-white">${total.toLocaleString()}</span>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 py-3.5 text-sm font-bold text-slate-950 hover:brightness-110 transition-all cursor-pointer"
            >
              Confirm &amp; Place Demo Order — ${total.toLocaleString()}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
