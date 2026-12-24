import React, { useState } from 'react';
import { ShieldCheck, Globe, Cpu, Code2, Check, Minus } from 'lucide-react';

const SDK_SNIPPETS: Record<string, string> = {
  Python: `from shipping import ShippingClient

client = CloudXClient(api_key="cx_live_9481a")
res = client.nlp.extract_entities(
    text="Deploy Edge Node X1 across EU-Central.",
    mode="zero_egress"
)
print(res.latency_ms, res.entities)`,
  TypeScript: `import { Shipping } from "@shipping/sdk";

const sx = new Shipping({ apiKey: process.env.SHIPPING_KEY });
const res = await cx.vector.rerank({
  query: "HIPAA compliant RAG hardware",
  topK: 3,
});
console.log(res.latencyMs, res.matches);`,
  cURL: `curl -X POST https://api.shipping.io/v2/nlp/extract-entities \\
  -H "Authorization: Bearer shp_live_9481a" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"shipping-ner-v4-turbo","text":"Fast edge NLP"}'`,
};

export const ArchitectureBento: React.FC = () => {
  const [sdkLang, setSdkLang] = useState<'Python' | 'TypeScript' | 'cURL'>('Python');

  const matrixRows = [
    { feature: 'Neural Token Quota', starter: '10M / mo', enterprise: '100M / mo', edge: 'Unlimited Local' },
    { feature: 'Global P95 Latency', starter: '18 ms', enterprise: '12 ms VPC', edge: '11.8 ms On-Prem' },
    { feature: 'Air-Gapped Zero Egress', starter: false, enterprise: 'PrivateLink', edge: true },
    { feature: 'SOC2 Type II & HIPAA BAA', starter: 'SOC2 Only', enterprise: true, edge: true },
    { feature: 'Custom LoRA Hot-Swap', starter: false, enterprise: true, edge: true },
    { feature: 'Hardware Ownership', starter: false, enterprise: false, edge: '100% Owned' },
  ];

  const renderCell = (val: string | boolean) => {
    if (val === true) return <Check className="mx-auto h-4 w-4 text-emerald-400" />;
    if (val === false) return <Minus className="mx-auto h-4 w-4 text-zinc-600" />;
    return <span className="font-mono text-xs text-zinc-200">{val}</span>;
  };

  return (
    <section id="architecture" className="relative py-20 sm:py-24 border-b border-white/[0.07] bg-[#040509]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
            LINEAR &amp; NOTHING-INSPIRED ARCHITECTURE
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineered for Zero-Trust Speed
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Every CloudX product—hardware or cloud—shares one unified SDK, cryptographic enclave model, and telemetry layer.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                Hardware-Isolated Enclaves
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Prompts, embeddings, and weights stay encrypted inside memory enclaves (AES-256-GCM). Zero training on customer payloads, ever.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 font-mono text-xs">
              <div>
                <div className="text-zinc-500 text-[10px]">ATTESTATION</div>
                <div className="text-emerald-400 mt-0.5">FIPS 140-3 L3</div>
              </div>
              <div>
                <div className="text-zinc-500 text-[10px]">DATA RETENTION</div>
                <div className="text-white mt-0.5">0.00 Seconds</div>
              </div>
            </div>
          </div>

          {/* SDK Bento Card */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <Code2 className="h-5 w-5 text-indigo-400" />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  Drop-In Unified SDK
                </h3>
              </div>

              <div className="flex rounded-lg border border-white/10 bg-black/40 p-0.5 font-mono text-[11px]">
                {(['Python', 'TypeScript', 'cURL'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSdkLang(lang)}
                    className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                      sdkLang === lang ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#05060A] p-4 font-mono text-xs leading-relaxed text-sky-200/90">
              {SDK_SNIPPETS[sdkLang]}
            </pre>
          </div>

          <div className="lg:col-span-6 glass-card rounded-2xl p-6 flex items-start gap-4">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                14 Anycast Edge Regions + Hybrid Burst
              </h3>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                Traffic automatically routes to the nearest healthy CloudX NPU cluster or bursts cleanly from your local Edge Node X1 during seasonal peaks.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 glass-card rounded-2xl p-6 flex items-start gap-4">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-400">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                Pre-Quantized FP8 Model Registry
              </h3>
              <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                40+ production models—multilingual NER, dense embeddings, rerankers, and RAG generators—tuned for deterministic JSON outputs.
              </p>
            </div>
          </div>
        </div>

        {/* Monospace Spec Comparison Table */}
        <div className="mt-12 glass-card rounded-2xl overflow-hidden">
          <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
              Deployment Tier Specification Matrix
            </h3>
            <span className="font-mono text-[11px] text-zinc-400">REV 2026.4</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  <th className="py-3.5 px-6">Capability</th>
                  <th className="py-3.5 px-6 text-center">Starter Cloud ($49/mo)</th>
                  <th className="py-3.5 px-6 text-center text-sky-300">Scale Enterprise ($249/mo)</th>
                  <th className="py-3.5 px-6 text-center text-indigo-300">Edge Node X1 ($1,499)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                {matrixRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="py-3.5 px-6 font-medium text-zinc-200">{row.feature}</td>
                    <td className="py-3.5 px-6 text-center">{renderCell(row.starter)}</td>
                    <td className="py-3.5 px-6 text-center">{renderCell(row.enterprise)}</td>
                    <td className="py-3.5 px-6 text-center">{renderCell(row.edge)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
