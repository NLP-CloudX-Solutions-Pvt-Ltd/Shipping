import React, { useState } from 'react';
import { Cpu, HardDrive, Globe2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import {
  COMPUTE_TIERS,
  MEMORY_TIERS,
  DEPLOYMENT_REGIONS,
  ConfigOption,
} from '../data/catalog';

interface SystemConfiguratorProps {
  onAddConfiguredNode: (payload: {
    unitPrice: number;
    configSummary: string;
    sku: string;
  }) => void;
}

export const SystemConfigurator: React.FC<SystemConfiguratorProps> = ({ onAddConfiguredNode }) => {
  const basePrice = 1499;
  const [compute, setCompute] = useState<ConfigOption>(COMPUTE_TIERS[1]);
  const [memory, setMemory] = useState<ConfigOption>(MEMORY_TIERS[0]);
  const [region, setRegion] = useState<ConfigOption>(DEPLOYMENT_REGIONS[0]);
  const [carePlus, setCarePlus] = useState(false);

  const totalPrice =
    basePrice + compute.priceDelta + memory.priceDelta + region.priceDelta + (carePlus ? 149 : 0);
  const estThroughput = compute.throughputBonus + memory.throughputBonus;

  const handleAdd = () => {
    const summary = `${compute.label} · ${memory.label} · ${region.label}${
      carePlus ? ' · +Care+ SLA' : ''
    }`;
    onAddConfiguredNode({
      unitPrice: totalPrice,
      configSummary: summary,
      sku: `CX-X1-${compute.id.toUpperCase()}`,
    });
  };

  return (
    <section id="configurator" className="relative py-20 sm:py-24 border-b border-white/[0.07] bg-[#040509]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
            APPLE-STYLE HARDWARE BUILDER
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Configure Your CloudX Edge Node X1
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Tailor neural compute density, HBM3e unified memory, and sovereign firmware pre-flashing.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Sticky Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="font-mono text-[10px] text-sky-400 uppercase tracking-widest">
                  CUSTOM BUILD SUMMARY
                </div>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  CloudX NPU Edge Node X1
                </h3>
              </div>
              <div className="text-right">
                <div className="font-mono text-2xl font-bold text-white">
                  ${totalPrice.toLocaleString()}
                </div>
                <div className="font-mono text-[11px] text-emerald-400">Ships in 24–48h</div>
              </div>
            </div>

            {/* Live Throughput Meter */}
            <div className="rounded-xl border border-sky-400/20 bg-sky-500/[0.06] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-300">Estimated FP8 Token Throughput</span>
                <span className="font-mono font-bold text-sky-300">
                  {estThroughput.toLocaleString()} tok/sec
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.round((estThroughput / 28000) * 100))}%` }}
                />
              </div>
              <p className="mt-2 font-mono text-[10px] text-zinc-400">
                Benchmark: Llama-3-70B / CloudX-NER-v4 concurrent batch 32
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Compute Core</span>
                <span className="font-mono text-zinc-200">{compute.label}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Memory &amp; NVMe</span>
                <span className="font-mono text-zinc-200">{memory.label}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Firmware Region</span>
                <span className="font-mono text-zinc-200">{region.label.split(' ')[0]}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Hardware Warranty</span>
                <span className="font-mono text-zinc-200">
                  {carePlus ? 'Care+ 24/7 Advance RMA' : 'Standard 1-Year Return'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 py-3.5 px-5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.28)] hover:brightness-110 transition-all cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Add Configured System — ${totalPrice.toLocaleString()}
            </button>
          </div>

          {/* Right Option Selectors */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Compute */}
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <Cpu className="h-4 w-4 text-sky-400" />
                <span>1. Select Neural Processing Tier</span>
              </div>
              <div className="grid gap-3">
                {COMPUTE_TIERS.map((opt) => {
                  const selected = compute.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCompute(opt)}
                      className={`flex items-center justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-sky-400 bg-sky-500/10 shadow-[0_0_24px_rgba(56,189,248,0.12)]'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{opt.label}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">{opt.sublabel}</div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-sky-300">
                        {opt.priceDelta === 0 ? 'Included' : `+$${opt.priceDelta}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Memory & Storage */}
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <HardDrive className="h-4 w-4 text-indigo-400" />
                <span>2. Select Unified HBM3e Memory &amp; NVMe Cache</span>
              </div>
              <div className="grid gap-3">
                {MEMORY_TIERS.map((opt) => {
                  const selected = memory.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMemory(opt)}
                      className={`flex items-center justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-indigo-400 bg-indigo-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{opt.label}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">{opt.sublabel}</div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-indigo-300">
                        {opt.priceDelta === 0 ? 'Included' : `+$${opt.priceDelta}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Firmware Region & Care+ */}
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                <Globe2 className="h-4 w-4 text-emerald-400" />
                <span>3. Sovereign Firmware &amp; Enterprise Care+</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {DEPLOYMENT_REGIONS.map((opt) => {
                  const selected = region.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRegion(opt)}
                      className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-emerald-400/70 bg-emerald-500/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                      }`}
                    >
                      <div className="text-xs font-semibold text-white">{opt.label}</div>
                      <div className="mt-1 text-[11px] text-zinc-400">{opt.sublabel}</div>
                      <div className="mt-2 font-mono text-[11px] text-emerald-300">
                        {opt.priceDelta === 0 ? 'Included' : `+$${opt.priceDelta}`}
                      </div>
                    </button>
                  );
                })}
              </div>

              <label className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 cursor-pointer hover:border-white/25">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={carePlus}
                    onChange={(e) => setCarePlus(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-sky-400"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                      Add Mission-Critical Care+ (24/7 Hotline &amp; Next-Day Advance Swap)
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">
                      15-minute engineering response SLA + zero-downtime replacement unit.
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-white">+$149</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
