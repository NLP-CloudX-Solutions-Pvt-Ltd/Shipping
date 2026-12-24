import React from 'react';

interface ProductVisualProps {
  productId: string;
  compact?: boolean;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ productId, compact = false }) => {
  if (productId === 'edge-node-x1') {
    return (
      <div className={`relative w-full overflow-hidden rounded-xl bg-[#070910] border border-white/10 ${compact ? 'h-44' : 'h-72 sm:h-80'}`}>
        <div className="absolute inset-0 bg-dot-matrix opacity-50" />
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 h-44 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute inset-0 flex items-center justify-center p-4">
          {/* CloudX Edge Node X1 Chassis */}
          <div className="relative w-full max-w-[300px] rounded-2xl border border-white/15 bg-gradient-to-b from-zinc-800/90 via-zinc-900/95 to-black p-4 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.95)]">
            {/* Smoked Glass Top Plate */}
            <div className="relative h-24 rounded-xl border border-white/10 bg-gradient-to-br from-zinc-900/95 to-[#05060A] p-3 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(56,189,248,0.18),transparent_55%)]" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">NPU-X1 // 480 TOPS</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-sky-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                  ONLINE
                </span>
              </div>
              {/* Internal die grid */}
              <div className="mt-3 grid grid-cols-8 gap-1 opacity-75">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-3 rounded-[2px] border ${
                      idx % 5 === 0
                        ? 'border-sky-400/50 bg-sky-400/20'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Signature Front Light Bar */}
            <div className="mt-3 flex items-center justify-between gap-3 px-1">
              <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-300 shadow-[0_0_16px_rgba(56,189,248,0.8)]" />
              <div className="flex gap-1.5">
                <div className="h-2.5 w-4 rounded-sm border border-white/15 bg-zinc-950" />
                <div className="h-2.5 w-4 rounded-sm border border-white/15 bg-zinc-950" />
                <div className="h-2.5 w-2.5 rounded-full border border-sky-400/40 bg-sky-500/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (productId === 'neural-dev-kit') {
    return (
      <div className={`relative w-full overflow-hidden rounded-xl bg-[#070910] border border-white/10 ${compact ? 'h-44' : 'h-72'}`}>
        <div className="absolute inset-0 bg-arch-grid opacity-70" />
        <div className="absolute -bottom-10 right-6 h-36 w-36 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="relative h-full flex items-center justify-center p-4">
          <div className="w-full max-w-[230px] rounded-xl border border-white/15 bg-gradient-to-br from-zinc-800/80 to-zinc-950 p-3.5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
              <span className="font-mono text-[10px] text-indigo-300 tracking-wider">DEV-KIT // PRO</span>
              <span className="font-mono text-[9px] text-zinc-400">140 TOPS</span>
            </div>
            {/* Heatsink Fins */}
            <div className="space-y-1.5">
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="h-2 rounded-full bg-gradient-to-r from-zinc-700 via-zinc-800 to-zinc-700/60 border border-white/5" />
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.9)]" />
                <span className="font-mono text-[9px] text-zinc-400">USB4 · TB5</span>
              </div>
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-400/20">
                SDK READY
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (productId === 'mesh-cluster-pod') {
    return (
      <div className={`relative w-full overflow-hidden rounded-xl bg-[#070910] border border-white/10 ${compact ? 'h-44' : 'h-72'}`}>
        <div className="absolute inset-0 bg-dot-matrix opacity-40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-32 w-56 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative h-full flex items-center justify-center p-4">
          <div className="w-full max-w-[265px] space-y-1.5">
            {[1, 2, 3, 4].map((blade) => (
              <div
                key={blade}
                className="flex items-center justify-between rounded-md border border-white/12 bg-gradient-to-r from-zinc-900 via-zinc-800/80 to-zinc-950 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.9)]" />
                  <span className="font-mono text-[9px] text-zinc-300">BLADE-0{blade}</span>
                </div>
                <div className="flex gap-1">
                  <span className="h-1.5 w-6 rounded-full bg-violet-400/50" />
                  <span className="h-1.5 w-3 rounded-full bg-sky-400/60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Cloud SaaS / API / Software Add-on Telemetry Visuals
  const accentMap: Record<string, { glow: string; badge: string; bar: string; label: string }> = {
    'starter-cloud': {
      glow: 'bg-sky-500/20',
      badge: 'text-sky-300 border-sky-400/30 bg-sky-500/10',
      bar: 'from-sky-400 to-cyan-300',
      label: 'ANYCAST // 14 REGIONS',
    },
    'scale-enterprise': {
      glow: 'bg-indigo-500/25',
      badge: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/10',
      bar: 'from-indigo-400 to-sky-400',
      label: 'VPC // SOC2 + HIPAA',
    },
    'token-pack-100m': {
      glow: 'bg-emerald-500/20',
      badge: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
      bar: 'from-emerald-400 to-teal-300',
      label: '100,000,000 TOKENS',
    },
    'finetune-studio': {
      glow: 'bg-cyan-500/20',
      badge: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
      bar: 'from-cyan-400 to-blue-400',
      label: 'LORA + VECTOR RAG',
    },
    'care-plus-sla': {
      glow: 'bg-violet-500/20',
      badge: 'text-violet-300 border-violet-400/30 bg-violet-500/10',
      bar: 'from-violet-400 to-indigo-400',
      label: '24/7 KERNEL SLA',
    },
  };

  const style = accentMap[productId] ?? accentMap['starter-cloud'];

  return (
    <div className={`relative w-full overflow-hidden rounded-xl bg-[#070910] border border-white/10 ${compact ? 'h-44' : 'h-72'}`}>
      <div className="absolute inset-0 bg-arch-grid opacity-80" />
      <div className={`absolute -top-12 right-4 h-36 w-36 rounded-full blur-3xl ${style.glow}`} />
      <div className="relative h-full flex flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className={`font-mono text-[10px] px-2 py-0.5 rounded border ${style.badge}`}>
            {style.label}
          </span>
          <span className="font-mono text-[10px] text-zinc-500">TLS 1.3</span>
        </div>

        {/* Telemetry Waveform Bars */}
        <div className="flex items-end gap-1.5 h-16 px-1">
          {[38, 62, 48, 86, 74, 92, 68, 84, 56, 95, 78, 64].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-sm bg-white/[0.06] overflow-hidden h-full flex items-end">
              <div
                className={`w-full rounded-t-sm bg-gradient-to-t ${style.bar} opacity-80`}
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-zinc-400">
          <span>THROUGHPUT: 99.99%</span>
          <span className="text-zinc-200">READY</span>
        </div>
      </div>
    </div>
  );
};
