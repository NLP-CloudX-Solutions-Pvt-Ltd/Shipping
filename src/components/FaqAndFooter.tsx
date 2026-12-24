import React, { useState } from 'react';
import { ChevronDown, Cpu, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FAQS } from '../data/catalog';

export const FaqAndFooter: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* FAQ + Pre-Footer CTA */}
      <section className="relative py-20 sm:py-24 border-b border-white/[0.07] bg-[#040509]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
              QUESTIONS &amp; GUARANTEES
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="glass-card rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-white hover:bg-white/[0.02] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-sky-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/[0.06] px-5 py-4 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* High-Converting Pre-Footer Banner */}
          <div className="mt-16 glass-card relative overflow-hidden rounded-2xl p-8 sm:p-10 text-center">
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-sky-500/20 blur-3xl" />
            <h3 className="relative font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
              Ready to Accelerate Your AI Stack?
            </h3>
            <p className="relative mx-auto mt-2 max-w-xl text-sm text-zinc-400">
              Start with a 100M Token Pack or ship an Edge Node X1 backed by our 30-day enterprise guarantee.
            </p>
            <div className="relative mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="#storefront"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-6 py-3 text-sm font-bold text-slate-950 hover:brightness-110 transition-all"
              >
                Shop All Solutions
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#configurator"
                className="rounded-xl border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.1] transition-all"
              >
                Build Edge Node
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Footer */}
      <footer className="bg-[#05060A] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/15">
                  <Cpu className="h-4 w-4 text-sky-400" />
                </div>
                <div>
                  <div className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wider text-white">
                    Shipping
                  </div>
                  <div className="font-mono text-[10px] text-zinc-500">
                    INTELLIGENCE AT CLOUD &amp; EDGE SCALE
                  </div>
                </div>
              </div>
              <p className="max-w-sm text-xs text-zinc-400 leading-relaxed">
                Direct-to-engineering e-commerce storefront for high-throughput NLP cloud clusters, prepaid neural tokens, and sovereign edge hardware.
              </p>

              <form onSubmit={handleSubscribe} className="max-w-sm">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                  Hardware Drops &amp; Model Release Notes
                </label>
                {subscribed ? (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Subscribed! Watch your inbox for CloudX updates.
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="engineer@company.com"
                      className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-sky-400/50 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
                    >
                      Join
                    </button>
                  </div>
                )}
              </form>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
              <div className="space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Storefront</div>
                <a href="#storefront" className="block text-zinc-400 hover:text-white">Cloud Hardware</a>
                <a href="#storefront" className="block text-zinc-400 hover:text-white">SaaS Plans</a>
                <a href="#storefront" className="block text-zinc-400 hover:text-white">100M Token Packs</a>
                <a href="#configurator" className="block text-zinc-400 hover:text-white">Node Configurator</a>
              </div>
              <div className="space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Developers</div>
                <a href="#playground" className="block text-zinc-400 hover:text-white">API Playground</a>
                <a href="#architecture" className="block text-zinc-400 hover:text-white">Python &amp; TS SDK</a>
                <a href="#architecture" className="block text-zinc-400 hover:text-white">Spec Comparison</a>
                <a href="#reviews" className="block text-zinc-400 hover:text-white">Benchmarks</a>
              </div>
              <div className="space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Trust &amp; Legal</div>
                <span className="block text-zinc-400">SOC2 Type II Portal</span>
                <span className="block text-zinc-400">HIPAA BAA Request</span>
                <span className="block text-zinc-400">30-Day Hardware RMA</span>
                <span className="block text-zinc-400">support@shipping.io</span>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-zinc-500">
            <span>© {new Date().getFullYear()} Shipping. All rights reserved.</span>
            <span>BUILT FOR SUB-15MS ENTERPRISE NLP</span>
          </div>
        </div>
      </footer>
    </>
  );
};
