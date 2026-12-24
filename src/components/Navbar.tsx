import React, { useState } from 'react';
import { ShoppingBag, Search, Cpu, Menu, X, Activity } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  billingCycle: 'monthly' | 'annual';
  onToggleBilling: (cycle: 'monthly' | 'annual') => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  billingCycle,
  onToggleBilling,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Storefront', href: '#storefront' },
    { label: 'Configurator', href: '#configurator' },
    { label: 'API Playground', href: '#playground' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Reviews', href: '#reviews' },
  ];

  const handleSearchJump = (val: string) => {
    onSearchChange(val);
    if (val.trim().length > 0) {
      document.getElementById('storefront')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Live Cloud Telemetry Announcement Bar */}
      <div className="border-b border-white/10 bg-[#040508] px-4 py-1.5 text-center">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <Activity className="h-3 w-3" />
            ALL 14 SHIPPING INFERENCE REGIONS OPERATIONAL · 11.8MS GLOBAL P95
          </span>
          <span className="hidden sm:inline text-zinc-600">|</span>
          <span className="text-zinc-300">
            Use code <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300 border border-sky-400/30">SHIPPING20</span> for 20% off first deployment
          </span>
        </div>
      </div>

      {/* Main Glassmorphic Navigation */}
      <nav className="glass-nav">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Mark */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-gradient-to-br from-sky-500/20 via-indigo-500/10 to-transparent shadow-[0_0_20px_rgba(56,189,248,0.2)]">
              <Cpu className="h-4 w-4 text-sky-400 transition-transform duration-300 group-hover:scale-110" />
            </div>
            <div className="leading-tight">
              <div className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wider text-white">
                Shipping
              </div>
            </div>
          </a>

          {/* Desktop Section Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Controls: Quick Search, Billing Toggle, Cart */}
          <div className="flex items-center gap-2.5">
            <div className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchJump(e.target.value)}
                placeholder="Search nodes, SaaS, packs..."
                className="w-44 lg:w-52 rounded-lg border border-white/10 bg-white/[0.04] pl-8 pr-3 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-sky-400/50 focus:outline-none focus:ring-1 focus:ring-sky-400/30 transition-all"
              />
            </div>

            {/* SaaS Monthly / Annual Pill */}
            <div className="hidden sm:flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => onToggleBilling('monthly')}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  billingCycle === 'monthly' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => onToggleBilling('annual')}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  billingCycle === 'annual' ? 'bg-sky-500/20 text-sky-300' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Annual -20%
              </button>
            </div>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white hover:border-sky-400/50 hover:bg-sky-500/10 transition-all cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-sky-400" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-500 px-1.5 font-mono text-[11px] font-bold text-slate-950">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:bg-white/5"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#06070B]/95 px-4 py-4 space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchJump(e.target.value)}
                placeholder="Search hardware, SaaS plans, token packs..."
                className="w-full rounded-lg border border-white/10 bg-white/[0.04] pl-9 pr-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-sky-400/50 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
