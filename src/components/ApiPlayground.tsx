import React, { useState } from 'react';
import { Terminal, Play, Plus, Sparkles } from 'lucide-react';
import { PLAYGROUND_ENDPOINTS, PRODUCTS, Product } from '../data/catalog';

interface ApiPlaygroundProps {
  onAddToCart: (product: Product) => void;
}

export const ApiPlayground: React.FC<ApiPlaygroundProps> = ({ onAddToCart }) => {
  const [selectedEndpoint, setSelectedEndpoint] = useState(PLAYGROUND_ENDPOINTS[0]);
  const [monthlyMillions, setMonthlyMillions] = useState(80);
  const [simulatedRun, setSimulatedRun] = useState(0);

  // Cost calculation: Legacy cloud ~$2.40 / 1M vs CloudX ~$1.20 / 1M
  const legacyCost = Math.round(monthlyMillions * 2.4);
  const shippingCost = Math.round(monthlyMillions * 0.8);
  const monthlySavings = legacyCost - shippingCost;

  const recommendedProduct =
    monthlyMillions <= 15
      ? PRODUCTS.find((p) => p.id === 'starter-cloud')!
      : monthlyMillions <= 120
      ? PRODUCTS.find((p) => p.id === 'token-pack-100m')!
      : PRODUCTS.find((p) => p.id === 'scale-enterprise')!;

  return (
    <section id="playground" className="relative py-20 sm:py-24 border-b border-white/[0.07]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
              STRIPE-INSPIRED INTERACTIVE PLAYGROUND
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Test NLP Endpoints &amp; Estimate Savings
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-zinc-400">
            Inspect real JSON payloads, verify sub-15ms inference routing, and match your monthly token volume to the optimal plan.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Interactive API Console */}
          <div className="lg:col-span-7 glass-card rounded-2xl overflow-hidden flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-3">
              <div className="flex flex-wrap gap-1.5">
                {PLAYGROUND_ENDPOINTS.map((ep) => {
                  const active = ep.id === selectedEndpoint.id;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => setSelectedEndpoint(ep)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {ep.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setSimulatedRun((c) => c + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/30 px-3 py-1.5 font-mono text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/30 transition-colors cursor-pointer"
              >
                <Play className="h-3 w-3 fill-emerald-300" />
                Run Request
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 font-mono text-xs flex-1">
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/50 px-3 py-2">
                <div className="flex items-center gap-2 overflow-hidden">
                  <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">
                    {selectedEndpoint.method}
                  </span>
                  <span className="truncate text-zinc-300">
                    https://api.shipping.io{selectedEndpoint.path}
                  </span>
                </div>
                <span className="shrink-0 text-[11px] text-emerald-400">
                  {selectedEndpoint.latencyMs + (simulatedRun % 2)}ms · 200 OK
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-zinc-500">
                    <Terminal className="h-3 w-3" /> Request JSON
                  </div>
                  <pre className="h-56 overflow-auto rounded-xl border border-white/10 bg-[#05060A] p-3 text-[11px] leading-relaxed text-zinc-300">
                    {selectedEndpoint.requestPayload}
                  </pre>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-wider text-zinc-500">
                    <span>Live Response</span>
                    <span className="text-sky-400">{selectedEndpoint.tokensUsed} tokens</span>
                  </div>
                  <pre className="h-56 overflow-auto rounded-xl border border-emerald-500/20 bg-[#05060A] p-3 text-[11px] leading-relaxed text-emerald-200/90">
                    {selectedEndpoint.responsePayload}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Right Cost & Plan Recommender */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
                <Sparkles className="h-4 w-4" />
                <span>TOKEN VOLUME CALCULATOR</span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                {monthlyMillions}M Tokens / Month
              </h3>

              <input
                type="range"
                min={10}
                max={300}
                step={10}
                value={monthlyMillions}
                onChange={(e) => setMonthlyMillions(Number(e.target.value))}
                aria-label="Monthly token volume in millions"
                className="mt-4 w-full accent-sky-400 cursor-pointer"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-500">
                <span>10M</span>
                <span>100M</span>
                <span>200M</span>
                <span>300M+</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
                  <div className="text-[11px] text-zinc-500">Legacy Cloud APIs</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-zinc-400 line-through">
                    ${legacyCost}/mo
                  </div>
                </div>
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5">
                  <div className="text-[11px] text-emerald-300">Shipping Rate</div>
                  <div className="mt-1 font-mono text-lg font-bold text-white">
                    ${shippingCost}/mo
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-sky-400/20 bg-sky-500/[0.07] px-4 py-2.5 text-xs text-sky-200 flex justify-between items-center">
                <span>Estimated Monthly Savings</span>
                <span className="font-mono font-bold text-sky-300">${monthlySavings}/mo saved</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Recommended Match
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">{recommendedProduct.name}</div>
                  <div className="text-xs text-zinc-400">{recommendedProduct.tagline}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(recommendedProduct)}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add (${recommendedProduct.priceMonthly})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
