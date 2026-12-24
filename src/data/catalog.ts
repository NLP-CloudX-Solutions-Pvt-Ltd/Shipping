export type ProductCategory = 'all' | 'hardware' | 'saas' | 'api' | 'addons';

export interface Product {
  id: string;
  sku: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  priceMonthly: number;
  priceAnnual?: number;
  isOneTime: boolean;
  badge?: string;
  rating: number;
  reviewsCount: number;
  stockStatus: string;
  latencySpec: string;
  image?: string;
  visualAccent: 'cyan' | 'indigo' | 'emerald' | 'violet';
  specs: { label: string; value: string }[];
  highlights: string[];
}

export interface CartItem {
  cartId: string;
  productId: string;
  name: string;
  sku: string;
  unitPrice: number;
  billingLabel: string;
  quantity: number;
  image?: string;
  configSummary?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'edge-node-x1',
    sku: 'SHIP-NPU-X1',
    name: 'CloudX NPU Edge Node X1',
    tagline: 'On-premise 128-core NLP & LLM inference appliance with zero cloud egress.',
    description:
      'Engineered in anodized obsidian aluminum with smoked-glass thermal telemetry. Deploys 70B-parameter NLP models inside your private rack or studio with sub-14ms token latency and hardware-isolated AES-256 enclaves.',
    category: 'hardware',
    categoryLabel: 'Cloud Hardware',
    priceMonthly: 1499,
    isOneTime: true,
    badge: 'Flagship Hardware',
    rating: 4.9,
    reviewsCount: 184,
    stockStatus: 'In Stock · Ships in 24h',
    latencySpec: '11.8 ms P95',
    image: '/images/hero-edge-node.png',
    visualAccent: 'cyan',
    specs: [
      { label: 'Neural Compute', value: '128-Core CloudX NPU (480 TOPS)' },
      { label: 'Unified Memory', value: '128 GB HBM3e + 4 TB Gen5 NVMe' },
      { label: 'Network I/O', value: 'Dual 25GbE SFP28 + Thunderbolt 5' },
      { label: 'Power Envelope', value: '165W Whisper-Quiet (22 dBA)' },
    ],
    highlights: [
      'Pre-loaded CloudX OS & 18 quantized NLP foundation models',
      'Zero-egress air-gapped deployment mode included',
      '30-day risk-free enterprise hardware trial',
    ],
  },
  {
    id: 'neural-dev-kit',
    sku: 'SHIP-DEV-PRO',
    name: 'CloudX Neural Dev Kit Pro',
    tagline: 'Compact desktop AI accelerator + hardware-signed SDK token key.',
    description:
      'Built for AI engineers prototyping low-latency RAG pipelines, multilingual entity extraction, and offline voice/text agents right from a Mac or Linux workstation.',
    category: 'hardware',
    categoryLabel: 'Cloud Hardware',
    priceMonthly: 399,
    isOneTime: true,
    badge: 'Developer Favorite',
    rating: 4.8,
    reviewsCount: 312,
    stockStatus: 'In Stock · Ships Today',
    latencySpec: '16.4 ms P95',
    image: '/images/dev-kit-pro.png',
    visualAccent: 'indigo',
    specs: [
      { label: 'Accelerator', value: '32-Core Edge Tensor Die (140 TOPS)' },
      { label: 'Memory', value: '32 GB LPDDR5X + 1 TB NVMe' },
      { label: 'Interface', value: 'USB4 / Thunderbolt + 10GbE' },
      { label: 'Includes', value: '25M CloudX Fallback API Credits' },
    ],
    highlights: [
      'Plug-and-play Docker & Python SDK sync in under 90 seconds',
      'Seamless hybrid burst to CloudX Global Mesh when traffic spikes',
      'Machined CNC aluminum heatsink chassis',
    ],
  },
  {
    id: 'mesh-cluster-pod',
    sku: 'SHIP-POD-4U',
    name: 'CloudX Mesh Cluster Pod',
    tagline: '4U enterprise rack cluster for high-concurrency private AI clouds.',
    description:
      'Multi-node optical interconnect rack appliance engineered for banks, healthcare networks, and SaaS platforms handling 150,000+ concurrent NLP requests per minute.',
    category: 'hardware',
    categoryLabel: 'Cloud Hardware',
    priceMonthly: 3299,
    isOneTime: true,
    badge: 'Enterprise Rack',
    rating: 5.0,
    reviewsCount: 64,
    stockStatus: 'Built to Order · 3 Days',
    latencySpec: '7.2 ms P95',
    image: '/images/mesh-cluster-pod.png',
    visualAccent: 'violet',
    specs: [
      { label: 'Cluster Fabric', value: '4x 128-Core NPU Blades (1.92 PFLOPS)' },
      { label: 'Memory Pool', value: '512 GB ECC Unified Memory' },
      { label: 'Security', value: 'FIPS 140-3 Level 3 HSM Enclave' },
      { label: 'Redundancy', value: 'Dual Hot-Swap Titanium PSUs' },
    ],
    highlights: [
      'Automatic Kubernetes & Terraform operator included',
      'Hardware-level tenant isolation for multi-team orgs',
      'White-glove rack onboarding & 3-year NBD replacement',
    ],
  },
  {
    id: 'starter-cloud',
    sku: 'SHIP-SAAS-START',
    name: 'CloudX Starter Cloud',
    tagline: 'Managed global NLP APIs, semantic search & 10M monthly tokens.',
    description:
      'Launch production NLP workflows immediately without provisioning servers. Includes managed embeddings, sentiment classification, PII redaction, and real-time translation.',
    category: 'saas',
    categoryLabel: 'Cloud SaaS Plan',
    priceMonthly: 49,
    priceAnnual: 39,
    isOneTime: false,
    badge: 'Instant Provision',
    rating: 4.8,
    reviewsCount: 540,
    stockStatus: 'Instant Activation',
    latencySpec: '18 ms Global',
    visualAccent: 'cyan',
    specs: [
      { label: 'Included Quota', value: '10M Neural Tokens / month' },
      { label: 'Rate Limit', value: '1,200 Requests / sec burst' },
      { label: 'Uptime SLA', value: '99.9% Multi-Region Anycast' },
      { label: 'Retention', value: 'Zero Prompt Data Logging' },
    ],
    highlights: [
      'Access 40+ optimized NLP & embedding models via 1 API key',
      'Built-in streaming webhooks & Prometheus metrics',
      'Cancel or upgrade anytime with zero lock-in',
    ],
  },
  {
    id: 'scale-enterprise',
    sku: 'SHIP-SAAS-ENT',
    name: 'CloudX Scale Enterprise',
    tagline: 'Dedicated GPU/NPU cluster, 100M tokens/mo & SOC2 + HIPAA BAA.',
    description:
      'For high-throughput AI products demanding isolated single-tenant inference lanes, custom LoRA adapters, and guaranteed sub-15ms P95 latency across 14 global regions.',
    category: 'saas',
    categoryLabel: 'Cloud SaaS Plan',
    priceMonthly: 249,
    priceAnnual: 199,
    isOneTime: false,
    badge: 'Most Popular',
    rating: 4.9,
    reviewsCount: 418,
    stockStatus: 'Instant Activation',
    latencySpec: '12 ms Dedicated',
    visualAccent: 'indigo',
    specs: [
      { label: 'Included Quota', value: '100M Neural Tokens / month' },
      { label: 'Cluster Mode', value: 'Isolated Single-Tenant VPC Peering' },
      { label: 'Compliance', value: 'SOC2 Type II, GDPR & HIPAA BAA' },
      { label: 'Uptime SLA', value: '99.99% Financially Backed' },
    ],
    highlights: [
      'Private AWS / GCP / Azure PrivateLink connectivity',
      'Custom fine-tuned model weights hot-swapped in 4 seconds',
      'Dedicated Slack channel with CloudX kernel engineers',
    ],
  },
  {
    id: 'token-pack-100m',
    sku: 'SHIP-TOK-100M',
    name: '100M Neural Token Pack',
    tagline: 'Never-expiring priority inference credits for all CloudX endpoints.',
    description:
      'Pre-purchase high-priority compute tokens at locked wholesale rates. Credits roll over indefinitely and automatically activate across both Cloud API and hybrid Edge Node bursts.',
    category: 'api',
    categoryLabel: 'API Credit Pack',
    priceMonthly: 120,
    isOneTime: true,
    badge: 'Best Value / Token',
    rating: 4.9,
    reviewsCount: 689,
    stockStatus: 'Digital Key · Instant',
    latencySpec: 'Priority Lane',
    visualAccent: 'emerald',
    specs: [
      { label: 'Credit Volume', value: '100,000,000 Tokens ($1.20 / 1M)' },
      { label: 'Expiration', value: 'Never Expires · Perpetual Rollover' },
      { label: 'Routing Tier', value: 'Tier-1 Priority Queue' },
      { label: 'Scope', value: 'Chat, NER, Embeddings, Rerank' },
    ],
    highlights: [
      '42% cheaper than pay-as-you-go hyperscaler inference rates',
      'Shareable across unlimited projects and staging environments',
      'Real-time spend alerts & hard budget circuit breakers',
    ],
  },
  {
    id: 'finetune-studio',
    sku: 'SHIP-ADD-LORA',
    name: 'Fine-Tuning Studio Suite',
    tagline: 'Automated LoRA training & managed hybrid vector RAG pipeline.',
    description:
      'Upload domain documents or JSONL datasets to train, evaluate, and deploy bespoke enterprise NLP adapters in minutes with built-in hallucination guardrails.',
    category: 'addons',
    categoryLabel: 'Software Add-On',
    priceMonthly: 199,
    isOneTime: true,
    badge: 'No-Code + CLI',
    rating: 4.8,
    reviewsCount: 195,
    stockStatus: 'License Key · Instant',
    latencySpec: '5-Min Train',
    visualAccent: 'cyan',
    specs: [
      { label: 'Training Engine', value: 'QLoRA + DPO Automated Pipeline' },
      { label: 'Vector Index', value: '50M Vectors Managed HNSW' },
      { label: 'Guardrails', value: 'PII Masking + Citation Scoring' },
      { label: 'Export', value: 'GGUF / Safetensors / Edge Sync' },
    ],
    highlights: [
      'One-click deployment to both CloudX SaaS and Edge Node X1',
      'Side-by-side benchmark harness for accuracy & latency',
      'Includes lifetime license for 1 workspace',
    ],
  },
  {
    id: 'care-plus-sla',
    sku: 'SHIP-CARE-247',
    name: 'Mission-Critical Care+ SLA',
    tagline: '24/7 kernel engineer hotline & next-day hardware replacement.',
    description:
      'Comprehensive operational peace of mind covering both cloud inference routing and physical Edge Node appliances, backed by a 15-minute critical response guarantee.',
    category: 'addons',
    categoryLabel: 'Enterprise Support',
    priceMonthly: 149,
    isOneTime: true,
    rating: 5.0,
    reviewsCount: 127,
    stockStatus: 'Active Immediately',
    latencySpec: '15-Min SLA',
    visualAccent: 'violet',
    specs: [
      { label: 'Response Time', value: '<15 Minutes (24/7/365 Pager)' },
      { label: 'Hardware Swap', value: 'Next-Business-Day Advance RMA' },
      { label: 'Architecture Review', value: 'Quarterly Latency & Cost Audit' },
      { label: 'Coverage', value: '12 Months Full Stack' },
    ],
    highlights: [
      'Direct escalation to CloudX Systems Engineers',
      'Advance replacement ships before defective unit returns',
      'Covers firmware zero-day patching & custom compliance reports',
    ],
  },
];

export interface ConfigOption {
  id: string;
  label: string;
  sublabel: string;
  priceDelta: number;
  throughputBonus: number;
}

export const COMPUTE_TIERS: ConfigOption[] = [
  { id: 'npu-64', label: '64-Core NPU Base', sublabel: '240 TOPS · Ideal for 7B–14B models', priceDelta: 0, throughputBonus: 6200 },
  { id: 'npu-128', label: '128-Core NPU Pro', sublabel: '480 TOPS · Full 70B FP8 inference', priceDelta: 450, throughputBonus: 12400 },
  { id: 'npu-256', label: '256-Core NPU Ultra', sublabel: '960 TOPS · Multi-model concurrent mesh', priceDelta: 1100, throughputBonus: 23800 },
];

export const MEMORY_TIERS: ConfigOption[] = [
  { id: 'mem-128', label: '128 GB HBM3e · 4 TB NVMe', sublabel: 'Standard vector & context cache', priceDelta: 0, throughputBonus: 0 },
  { id: 'mem-256', label: '256 GB HBM3e · 8 TB NVMe', sublabel: 'Extended 1M-token context window', priceDelta: 380, throughputBonus: 1800 },
  { id: 'mem-512', label: '512 GB HBM3e · 16 TB NVMe', sublabel: 'In-memory enterprise RAG corpus', priceDelta: 890, throughputBonus: 3900 },
];

export const DEPLOYMENT_REGIONS: ConfigOption[] = [
  { id: 'us-east', label: 'US-East (Virginia) + Local Airgap', sublabel: 'Pre-flashed US compliance image', priceDelta: 0, throughputBonus: 0 },
  { id: 'eu-central', label: 'EU-Central (Frankfurt) + GDPR Lock', sublabel: 'Sovereign EU cryptographic keys', priceDelta: 120, throughputBonus: 0 },
  { id: 'ap-south', label: 'AP-South (Mumbai / Singapore)', sublabel: 'Low-latency APAC edge firmware', priceDelta: 120, throughputBonus: 0 },
];

export interface PlaygroundEndpoint {
  id: string;
  label: string;
  method: string;
  path: string;
  latencyMs: number;
  tokensUsed: number;
  requestPayload: string;
  responsePayload: string;
}

export const PLAYGROUND_ENDPOINTS: PlaygroundEndpoint[] = [
  {
    id: 'ner',
    label: 'Sentiment & NER',
    method: 'POST',
    path: '/v2/nlp/extract-entities',
    latencyMs: 11,
    tokensUsed: 142,
    requestPayload: `{
  "model": "shipping-ner-v4-turbo",
  "text": "Shipping Edge Node X1 cut inference latency by 74% for Stripe EU.",
  "redact_pii": true
}`,
    responsePayload: `{
  "status": "ok",
  "latency_ms": 11.4,
  "region": "edge-eu-fra-02",
  "entities": [
    { "text": "Shipping Edge Node X1", "type": "PRODUCT", "confidence": 0.994 },
    { "text": "74%", "type": "METRIC", "confidence": 0.989 },
    { "text": "Stripe EU", "type": "ORG", "confidence": 0.991 }
  ],
  "sentiment": { "label": "POSITIVE", "score": 0.96 }
}`,
  },
  {
    id: 'rag',
    label: 'Semantic RAG Rerank',
    method: 'POST',
    path: '/v2/vector/rerank-ground',
    latencyMs: 14,
    tokensUsed: 380,
    requestPayload: `{
  "model": "shipping-rerank-pro",
  "query": "Zero-trust SOC2 compliance for air-gapped Shipping nodes",
  "top_k": 2,
  "enforce_citations": true
}`,
    responsePayload: `{
  "status": "grounded",
  "latency_ms": 14.1,
  "hallucination_risk": 0.002,
  "matches": [
    { "doc_id": "sec-enclave-09", "score": 0.978, "verified": true },
    { "doc_id": "fips-140-3-spec", "score": 0.951, "verified": true }
  ]
}`,
  },
  {
    id: 'translate',
    label: 'Realtime Multilingual',
    method: 'POST',
    path: '/v2/nlp/translate-stream',
    latencyMs: 9,
    tokensUsed: 96,
    requestPayload: `{
  "model": "shipping-polyglot-xl",
  "source_lang": "en",
  "target_langs": ["ja", "de", "hi"],
  "glossary_mode": "enterprise_tech"
}`,
    responsePayload: `{
  "status": "stream_complete",
  "latency_ms": 9.3,
  "translations": {
    "ja": "クラウドX エッジノードは超低遅延推論を提供します。",
    "de": "CloudX Edge Node liefert Inferenz mit ultraniedriger Latenz.",
    "hi": "क्लाउडएक्स एज नोड अत्यंत कम विलंबता वाला एआई अनुमान प्रदान करता है।"
  }
}`,
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Aarav Mehta',
    role: 'VP of Platform Engineering, FinPulse',
    tag: 'Hardware + Scale Plan',
    rating: 5,
    metric: '68% lower AI cloud bill',
    quote:
      'Replacing four cloud GPU instances with two CloudX NPU Edge Node X1 units paid for itself in 11 weeks. Sub-12ms NER responses in production without data leaving our VPC.',
  },
  {
    id: 'rev-2',
    author: 'Elena Rostova',
    role: 'Head of AI Infrastructure, NexaMed',
    tag: 'Enterprise SaaS',
    rating: 5,
    metric: '99.995% observed uptime',
    quote:
      'The HIPAA BAA onboarding and single-tenant VPC peering took less than an afternoon. Their Fine-Tuning Studio let our clinical team ship a grounded RAG copilot in five days.',
  },
  {
    id: 'rev-3',
    author: 'Marcus Vance',
    role: 'Principal ML Engineer, OrbitCommerce',
    tag: 'API Credit Pack',
    rating: 5,
    metric: '14ms global P95',
    quote:
      'We switched our semantic search and catalog tagging to the 100M Neural Token Pack. Never-expiring credits plus hard circuit breakers eliminated surprise monthly cloud bills.',
  },
];

export const FAQS = [
  {
    q: 'How fast do CloudX hardware units ship, and is there a trial period?',
    a: 'All in-stock CloudX NPU Edge Node X1 and Neural Dev Kit Pro units ship within 24 hours via insured express courier. Every hardware order includes a 30-day enterprise evaluation window with free return shipping if latency targets are not met.',
  },
  {
    q: 'Can I combine Cloud SaaS plans with on-premise CloudX Edge Hardware?',
    a: 'Yes. CloudX OS automatically supports hybrid burst routing: local Edge Nodes handle baseline inference with zero egress, while traffic spikes overflow seamlessly to your CloudX SaaS or 100M Token Pack balance.',
  },
  {
    q: 'Do API Token Packs expire if we do not use them within a month?',
    a: 'Never. All prepaid Neural Token Packs carry perpetual rollover across unlimited environments and team members.',
  },
  {
    q: 'What security and compliance certifications are included?',
    a: 'CloudX Scale Enterprise and all Edge Node appliances ship with SOC2 Type II attestation, zero prompt data retention, AES-256-GCM memory encryption, and optional HIPAA BAA + FIPS 140-3 HSM modules.',
  },
];
