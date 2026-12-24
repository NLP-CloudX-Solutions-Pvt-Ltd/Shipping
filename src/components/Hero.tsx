import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Server, SlidersHorizontal, Sparkles } from 'lucide-react';
import { ProductVisual } from './ProductVisual';

interface HeroProps {
  onQuickAddFlagship: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onQuickAddFlagship }) => {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.07] bg-arch-grid pt-14 pb-20 sm:pt-20 sm:pb-24">
      {/* Radial Spotlights (Linear + Vercel inspired) */}
      <div className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[480px] w-[760px] rounded-full bg-sky-500/12 blur-[130px]" />
      <div className="pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full bg-indigo-500/12 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-mono text-sky-300">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              <span>GEN-4 NEURAL HARDWARE & CLOUD STORE</span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.06]">
              Enterprise NLP &amp; Cloud Compute.{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-400 bg-clip-text text-transparent">
                Ready to Deploy.
              </span>
            </h1>

            <p className="max-w-xl text-base text-zinc-400 sm:text-lg leading-relaxed">
              Shop precision-engineered Edge AI appliances, dedicated NLP cloud clusters, and
              never-expiring API token packs from <strong className="text-zinc-200">Shipping</strong>.
              Zero hyperscaler bloat—ship hardware today or provision global endpoints in 4 seconds.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#storefront"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.35)] hover:brightness-110 transition-all"
              >
                Explore Solutions
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#configurator"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-white hover:border-sky-400/40 hover:bg-white/[0.08] transition-all"
              >
                <SlidersHorizontal className="h-4 w-4 text-sky-400" />
                Configure Edge Node
              </a>
            </div>

            {/* Instant Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 max-w-lg">
              <div>
                <div className="font-mono text-xl font-bold text-white">11.8ms</div>
                <div className="text-xs text-zinc-400 mt-0.5">Global P95 Latency</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-white">99.99%</div>
                <div className="text-xs text-zinc-400 mt-0.5">Financially Backed SLA</div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-white">30-Day</div>
                <div className="text-xs text-zinc-400 mt-0.5">Risk-Free Hardware Trial</div>
              </div>
            </div>
          </div>

          {/* Right Flagship Showcase Card (Apple Pro + Nothing Tech style) */}
          <div className="lg:col-span-6">
            <div className="glass-card relative rounded-2xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
                    FLAGSHIP RELEASE · CX-NPU-X1
                  </span>
                  <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    CloudX NPU Edge Node X1
                  </h2>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg font-bold text-white">$1,499</div>
                  <div className="text-[11px] text-emerald-400">In Stock · Ships 24h</div>
                </div>
              </div>

              <ProductVisual productId="edge-node-x1" />

              {/* Floating Telemetry & Direct Buy Strip */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <Zap className="h-3.5 w-3.5 text-sky-400" />
                    Throughput
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-white">12,400 tok/s</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Security
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-white">AES-256 Enclave</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <Server className="h-3.5 w-3.5 text-indigo-400" />
                    Memory
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-white">128 GB HBM3e</div>
                </div>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={onQuickAddFlagship}
                  className="flex-1 rounded-xl bg-white text-slate-950 py-2.5 px-4 text-xs font-bold hover:bg-sky-200 transition-colors cursor-pointer"
                >
                  Quick Add to Cart — $1,499
                </button>
                <a
                  href="#configurator"
                  className="rounded-xl border border-white/15 bg-white/[0.04] py-2.5 px-4 text-center text-xs font-semibold text-zinc-200 hover:bg-white/[0.08] transition-colors"
                >
                  Customize Specs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
