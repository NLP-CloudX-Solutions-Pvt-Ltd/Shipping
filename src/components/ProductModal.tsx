import React from 'react';
import { X, Check, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  billingCycle: 'monthly' | 'annual';
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  billingCycle,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const price =
    !product.isOneTime && billingCycle === 'annual' && product.priceAnnual
      ? product.priceAnnual
      : product.priceMonthly;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="glass-card relative w-full max-w-2xl rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <ProductVisual productId={product.id} compact />
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 font-mono text-[11px] space-y-1">
              <div className="flex justify-between text-zinc-400">
                <span>SKU</span>
                <span className="text-zinc-200">{product.sku}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Status</span>
                <span className="text-emerald-400">{product.stockStatus}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Latency</span>
                <span className="text-sky-400">{product.latencySpec}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400">
                <span>{product.categoryLabel}</span>
                <span className="text-zinc-600">•</span>
                <span className="inline-flex items-center gap-1 text-amber-400">
                  <Star className="h-3 w-3 fill-amber-400" />
                  {product.rating.toFixed(1)} ({product.reviewsCount} reviews)
                </span>
              </div>

              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                {product.name}
              </h3>

              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between gap-4 text-xs">
                    <span className="text-zinc-500">{spec.label}</span>
                    <span className="font-mono text-zinc-200 text-right">{spec.value}</span>
                  </div>
                ))}
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                {product.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2 text-xs text-zinc-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
              <div>
                <div className="font-mono text-2xl font-bold text-white">
                  ${price.toLocaleString()}
                  {!product.isOneTime && <span className="text-xs font-normal text-zinc-400">/mo</span>}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {product.isOneTime ? 'One-time purchase · 30-day guarantee' : 'Cancel anytime · Instant key'}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-5 py-3 text-xs font-bold text-slate-950 hover:brightness-110 transition-all cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
