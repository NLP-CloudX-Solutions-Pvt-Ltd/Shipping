import React, { useMemo, useState } from 'react';
import { Star, Plus, Eye, ArrowUpDown, X } from 'lucide-react';
import { Product, ProductCategory, PRODUCTS } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductStorefrontProps {
  billingCycle: 'monthly' | 'annual';
  searchQuery: string;
  onClearSearch: () => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Solutions' },
  { id: 'hardware', label: 'Cloud Hardware' },
  { id: 'saas', label: 'SaaS Plans' },
  { id: 'api', label: 'API Credit Packs' },
  { id: 'addons', label: 'Add-Ons & SLA' },
];

export const ProductStorefront: React.FC<ProductStorefrontProps> = ({
  billingCycle,
  searchQuery,
  onClearSearch,
  onAddToCart,
  onQuickView,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const getDisplayPrice = (product: Product) => {
    if (!product.isOneTime && billingCycle === 'annual' && product.priceAnnual) {
      return product.priceAnnual;
    }
    return product.priceMonthly;
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.tagline.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => getDisplayPrice(a) - getDisplayPrice(b));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => getDisplayPrice(b) - getDisplayPrice(a));
    }
    return list;
  }, [activeCategory, sortBy, searchQuery, billingCycle]);

  return (
    <section id="storefront" className="relative py-20 sm:py-24 border-b border-white/[0.07]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
              DIRECT STOREFRONT CATALOG
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Hardware, Cloud Plans &amp; Token Packs
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Mix physical Edge NPU appliances with managed SaaS clusters or perpetual API credits in a single checkout.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {searchQuery && (
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-xs text-sky-300 hover:bg-sky-500/20 cursor-pointer"
              >
                <span>Filter: "{searchQuery}"</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
                aria-label="Sort products"
                className="rounded-xl border border-white/10 bg-[#0B0D14] pl-8 pr-4 py-2 text-xs font-medium text-zinc-200 focus:border-sky-400/50 focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-slate-950 font-semibold shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                    : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <p className="text-sm text-zinc-300">No solutions matched "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                onClearSearch();
              }}
              className="mt-4 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
            >
              Reset Catalog Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const displayPrice = getDisplayPrice(product);
              return (
                <article
                  key={product.id}
                  className="glass-card glass-card-hover flex flex-col rounded-2xl p-4"
                >
                  <div className="relative">
                    <ProductVisual productId={product.id} compact />
                    {product.badge && (
                      <span className="absolute top-2.5 left-2.5 rounded-md border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300 backdrop-blur-md">
                        {product.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Inspect ${product.name}`}
                      className="absolute top-2.5 right-2.5 rounded-lg border border-white/15 bg-black/70 p-1.5 text-zinc-300 hover:border-sky-400/50 hover:text-white backdrop-blur-md transition-colors cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-500">{product.categoryLabel}</span>
                      <span className="inline-flex items-center gap-1 text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400" />
                        {product.rating.toFixed(1)}
                        <span className="text-zinc-500">({product.reviewsCount})</span>
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                      {product.tagline}
                    </p>

                    {/* Micro Spec Pill Strip */}
                    <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 font-mono text-[10px]">
                      <span className="text-emerald-400">{product.stockStatus}</span>
                      <span className="text-zinc-400">{product.latencySpec}</span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="font-mono text-xl font-bold text-white">
                            ${displayPrice.toLocaleString()}
                          </span>
                          {!product.isOneTime && (
                            <span className="text-[11px] text-zinc-400">/mo</span>
                          )}
                        </div>
                        {!product.isOneTime && billingCycle === 'annual' && (
                          <span className="block font-mono text-[10px] text-sky-400">
                            Billed annually
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
