import React from 'react';
import { Shield, Lock, Globe, Cpu } from 'lucide-react';

export const LogoStrip: React.FC = () => {
  const partners = [
    'FINPULSE AI',
    'NEXAMED LABS',
    'ORBITCOMMERCE',
    'VERITAS CLOUD',
    'AEROSTACK DATA',
    'KINETIC QUANT',
  ];

  return (
    <section className="border-b border-white/[0.06] bg-[#040509] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <Shield className="h-3.5 w-3.5 text-sky-400" /> SOC2 TYPE II
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <Lock className="h-3.5 w-3.5 text-emerald-400" /> HIPAA &amp; GDPR
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <Globe className="h-3.5 w-3.5 text-indigo-400" /> 14 ANYCAST REGIONS
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <Cpu className="h-3.5 w-3.5 text-cyan-400" /> ZERO DATA LOGGING
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {partners.map((brand) => (
              <span
                key={brand}
                className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.22em] text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
