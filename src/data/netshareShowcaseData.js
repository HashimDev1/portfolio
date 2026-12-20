/**
 * Verified data source for the permanent `/projects/netshare` showcase page.
 *
 * PERMANENCE RULE:
 * - Never alter `NETSHARE_SHOWCASE_ROUTE` after printing physical networking cards.
 * - Update copy, team details, screenshots, or service statuses here without changing the QR URL.
 * - Only list verified technologies, links, and operational statuses from the project docs/codebase.
 */

export const NETSHARE_SHOWCASE_ROUTE = "/projects/netshare";
export const NETSHARE_PERMANENT_URL =
  "https://portfolio055.vercel.app/projects/netshare";

export const netshareShowcaseData = {
  seo: {
    title: "NetShare — Real Networks. Real Results. | Distributed Network Testing",
    description:
      "NetShare is a distributed network testing and intelligence platform built at COMSATS University Islamabad by Muhammad Hashim and Saqlain Mushtaq.",
    ogImage: "https://portfolio055.vercel.app/projects/netshare-landing.webp",
  },

  hero: {
    eyebrow: "COMSATS University Islamabad · Final Year Project",
    name: "NETSHARE",
    tagline: "Real Networks. Real Results.",
    subtitle: "Distributed Network Testing & Intelligence Platform",
    intro:
      "NetShare is a distributed network testing and intelligence platform designed to evaluate websites and digital services through cloud infrastructure, distributed nodes, and regional execution. It transforms collected testing evidence into structured findings, actionable recommendations, and understandable reports.",
    liveUrl: "https://netshare-kohl.vercel.app/",
    heroImage: "/projects/netshare-landing.webp",
    heroImageAlt: "NetShare web platform landing interface",
  },

  problems: [
    {
      index: "01",
      challenge: "Websites can behave differently across regions.",
      response:
        "Evaluates public URLs through regional execution paths instead of relying solely on one datacenter location.",
    },
    {
      index: "02",
      challenge: "Testing from one location cannot represent every user's experience.",
      response:
        "Pairs cloud execution with consenting distributed Android nodes so checks reflect varied network environments.",
    },
    {
      index: "03",
      challenge: "Raw technical output is difficult to interpret.",
      response:
        "Converts HTTP timings, status codes, headers, and DOM cues into clear indicators and optional plain-language summaries.",
    },
    {
      index: "04",
      challenge: "Teams need actionable evidence rather than disconnected measurements.",
      response:
        "Stores structured run telemetry, metadata, and optional diagnostic guidance together in one task record.",
    },
    {
      index: "05",
      challenge: "Monitoring and testing results should be understandable and comparable.",
      response:
        "Brings multiple website intelligence workflows into one consistent client workspace with run history.",
    },
  ],

  workflowStages: [
    {
      id: "target",
      step: "01",
      label: "Target Website",
      detail:
        "A client specifies a public website or digital service URL for authorized evaluation.",
      notes: [
        "Input URL validation and safety checks screen out private/internal targets (SSRF guardrails).",
        "Scope stays limited to authorized, read-only public evaluations.",
      ],
    },
    {
      id: "config",
      step: "02",
      label: "Task / Test Configuration",
      detail:
        "The user picks a supported check type and options inside the React client portal.",
      notes: [
        "Supports core checks such as Performance, Accessibility, Localization, and SSL Certificate inspection.",
        "Checks prepaid wallet balance inside MongoDB replica-set transactions before dispatching.",
      ],
    },
    {
      id: "selection",
      step: "03",
      label: "Execution Selection",
      detail:
        "The Node.js / Express orchestration API decides how to dispatch the task safely.",
      notes: [
        "Evaluates online node availability, consent rules (battery, Wi-Fi), and configured service flags.",
        "Uses BullMQ / Redis queueing when configured, with an in-memory dispatch fallback.",
        "Includes an optional Python Flask / scikit-learn node ranker with deterministic JS fallback.",
      ],
    },
    {
      id: "execution",
      step: "04",
      label: "Cloud Infrastructure / Distributed Nodes",
      detail:
        "Execution branches into either cloud infrastructure or consenting Android participant nodes.",
      notes: [
        "Cloud execution handles server-side checks and acts as a reliable fallback when peer nodes are unavailable.",
        "Distributed node execution uses Socket.IO signaling and ephemeral encrypted WebRTC DataChannels to opted-in Flutter / Kotlin Android devices.",
        "Android nodes enforce a persistent foreground notification, explicit opt-in toggle, VpnService guardrails, and 4-second GET-only probe limits.",
      ],
    },
    {
      id: "evidence",
      step: "05",
      label: "Evidence Collection",
      detail:
        "Structured telemetry returns from the executor and is validated before task completion.",
      notes: [
        "Captures HTTP status, response timing/TTFB, headers, TLS metadata, and lightweight DOM cues.",
        "Valid node completions trigger idempotent 70% node / 30% platform credit settlement in MongoDB.",
      ],
    },
    {
      id: "analysis",
      step: "06",
      label: "Analysis & Result Processing",
      detail:
        "The backend normalizes raw probe measurements and prepares structured task outputs.",
      notes: [
        "Raw measurements are preserved unmodified so findings stay evidence-backed.",
        "Optional multi-provider AI analysis (Gemini, Groq, Cloudflare Workers AI, Cohere) summarizes anomalies when API keys are configured.",
      ],
    },
    {
      id: "reports",
      step: "07",
      label: "Findings, Recommendations & Reports",
      detail:
        "Results appear in the client workspace as organized indicators, history, and actionable notes.",
      notes: [
        "Presents status codes, latency range, regional metadata, and comparison-ready run logs.",
        "Separates verified telemetry from optional AI-generated recommendations.",
      ],
    },
  ],

  screenshots: [
    {
      src: "/projects/netshare-performance.webp",
      title: "Performance Telemetry",
      caption: "HTTP status, response latency range, and per-execution history.",
    },
    {
      src: "/projects/netshare-results.webp",
      title: "Task Results & Evidence",
      caption: "Filterable client workspace displaying settled regional runs.",
    },
    {
      src: "/projects/netshare-mobile-wallet.webp",
      title: "Android Node App",
      caption: "Companion Flutter app showing contributor ledger and payout tracking.",
      portrait: true,
    },
  ],

  /**
   * All 9 existing NetShare service families.
   * Status honestly distinguishes implemented core modules from feature-gated modules
   * (disabled by default in production pending dedicated egress isolation).
   */
  capabilities: [
    {
      id: "performance-testing",
      icon: "Gauge",
      name: "Performance Testing",
      status: "implemented",
      statusLabel: "Implemented",
      explanation:
        "Evaluates website responsiveness, HTTP status codes, and timing indicators across regional paths.",
      useCase: "Diagnosing slow landing pages or regional latency spikes.",
      output: "Response latency range, TTFB, status code, and run history.",
    },
    {
      id: "public-data-fetch",
      icon: "Globe",
      name: "Public Data Fetch",
      status: "implemented",
      statusLabel: "Implemented",
      explanation:
        "Runs constrained, read-only GET requests on authorized public URLs under SSRF protection.",
      useCase: "Checking public responses, headers, and redirect chains.",
      output: "HTTP status, headers, and sanitized response metadata.",
    },
    {
      id: "accessibility-testing",
      icon: "Accessibility",
      name: "Accessibility Testing",
      status: "implemented",
      statusLabel: "Implemented",
      explanation:
        "Inspects lightweight DOM markers such as heading structure, image alt text, and language attributes.",
      useCase: "Catching baseline accessibility gaps alongside speed checks.",
      output: "Structured DOM cue flags and prioritized issue indicators.",
    },
    {
      id: "localization-testing",
      icon: "Languages",
      name: "Localization Testing",
      status: "implemented",
      statusLabel: "Implemented",
      explanation:
        "Checks how websites serve language, currency, headers, and redirects from regional networks.",
      useCase: "Verifying region-aware storefronts show the right local content.",
      output: "Locale cues, response headers, and regional comparison notes.",
    },
    {
      id: "ssl-monitoring",
      icon: "ShieldCheck",
      name: "SSL Certificate Monitoring",
      status: "implemented",
      statusLabel: "Implemented",
      explanation:
        "Inspects HTTPS certificate validity, issuer metadata, and upcoming expiry windows.",
      useCase: "Preventing avoidable security warnings and TLS outages.",
      output: "Validity status, issuer details, and remaining days to expiry.",
    },
    {
      id: "uptime-monitoring",
      icon: "Activity",
      name: "Regional Uptime Monitoring",
      status: "gated",
      statusLabel: "Feature-Gated",
      explanation:
        "Scheduled endpoint availability monitoring foundation designed to run over BullMQ/Redis when enabled.",
      useCase: "Tracking intermittent regional downtime on critical endpoints.",
      output: "Check timeline, availability status, and failure log (when enabled).",
    },
    {
      id: "content-change-monitoring",
      icon: "FileDiff",
      name: "Content Change Monitoring",
      status: "gated",
      statusLabel: "Feature-Gated",
      explanation:
        "Periodic page-comparison workflow built to detect unexpected changes on public pages.",
      useCase: "Watching pricing, policy, or critical announcement pages.",
      output: "Change status indicators and timestamped check logs (when enabled).",
    },
    {
      id: "ecommerce-intelligence",
      icon: "ShoppingBag",
      name: "E-commerce Intelligence",
      status: "gated",
      statusLabel: "Feature-Gated",
      explanation:
        "Regional storefront monitoring capability for product availability and localized listing behavior.",
      useCase: "Auditing how online store pages behave across target markets.",
      output: "Structured listing observations and regional status (when enabled).",
    },
    {
      id: "browser-page-inspection",
      icon: "MonitorCheck",
      name: "Browser Page Inspection",
      status: "gated",
      statusLabel: "Feature-Gated",
      explanation:
        "Headless browser inspection path designed for DOM extraction and visual screenshot capture.",
      useCase: "Inspecting rendered output on JavaScript-heavy web pages.",
      output: "DOM extract and screenshot evidence (disabled by default).",
    },
  ],

  differentiators: [
    {
      title: "Distributed execution model",
      description:
        "Routes validated read-only checks to consenting Android nodes over encrypted WebRTC DataChannels instead of exposing devices as open proxies.",
    },
    {
      title: "Cloud and node execution options",
      description:
        "Balances cloud infrastructure with peer node execution so checks still complete reliably when mobile nodes are offline.",
    },
    {
      title: "Regional testing capabilities",
      description:
        "Helps teams observe how public sites respond across genuine regional connections rather than a single datacenter.",
    },
    {
      title: "Evidence-oriented results",
      description:
        "Preserves raw HTTP timings, headers, TLS metadata, and DOM flags alongside every summary so findings can be audited.",
    },
    {
      title: "Structured findings and recommendations",
      description:
        "Pairs deterministic measurements with optional multi-provider AI briefs that translate anomalies into plain language.",
    },
    {
      title: "Multiple intelligence services in one platform",
      description:
        "Unifies core web checks, TLS inspection, and modular monitoring workflows inside one workspace and credit ledger.",
    },
  ],

  /**
   * Verified technologies grouped into the 6 required categories.
   * No unverified tools or placeholder logos.
   */
  techCategories: [
    {
      category: "Frontend",
      items: ["React 19", "Vite", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express 5",
        "REST API",
        "JWT Authentication",
        "Socket.IO",
      ],
    },
    {
      category: "Database",
      items: [
        "MongoDB Atlas (Replica Set)",
        "Mongoose ODM",
        "Redis (optional caching & sessions)",
      ],
    },
    {
      category: "Infrastructure",
      items: [
        "Docker",
        "BullMQ (optional queue w/ memory fallback)",
        "Resend / Brevo HTTPS Email",
        "Safepay (sandbox integration)",
      ],
    },
    {
      category: "Execution / Node System",
      items: [
        "Flutter",
        "Android Kotlin",
        "VpnService (TUN guardrail)",
        "WebRTC DataChannels",
        "Python / Flask ML (optional ranker)",
        "scikit-learn (Random Forest)",
      ],
    },
    {
      category: "Testing & Reporting",
      items: [
        "Constrained GET Probes (4s timeout)",
        "SSRF Validation Guardrails",
        "Performance, A11y, Locale & SSL Checks",
        "Double-Entry Credit Ledger (70/30)",
        "Multi-Provider AI Briefs (optional: Gemini, Groq, Workers AI, Cohere)",
      ],
    },
  ],

  team: [
    {
      id: "hashim",
      name: "Muhammad Hashim",
      initials: "MH",
      avatar: "/hashim-portrait.webp",
      contribution:
        "Backend orchestration, React client & admin portals, WebRTC signaling, credit ledger, and Flutter Android node integration.",
      portfolioUrl: "https://portfolio055.vercel.app/",
      linkedinUrl: "https://www.linkedin.com/in/muhammad-hashim-82518b280",
      githubUrl: "https://github.com/HashimDev1",
      email: "hashim8611932@gmail.com",
    },
    {
      id: "saqlain",
      name: "Saqlain Mushtaq",
      initials: "SM",
      avatar: null,
      contribution:
        "Frontend and backend development for NetShare — React/Vite client & participant web portals, Node.js/Express.js REST API, MongoDB/Redis integration, and Flutter Android integration.",
      portfolioUrl: null,
      linkedinUrl: "https://www.linkedin.com/in/saqlain-mushtaq-871868269/",
      githubUrl: null,
      email: "mushtaqsaqlain064@gmail.com",
    },
  ],

  supervisor: {
    label: "Project Supervisor",
    name: "Mr. Qasim Malik",
    institution: "COMSATS University Islamabad",
  },

  importantLinks: [
    {
      label: "Live Project",
      value: "netshare-kohl.vercel.app",
      url: "https://netshare-kohl.vercel.app/",
      note: "Deployed web platform",
      kind: "external",
    },
    {
      label: "Project Portfolio",
      value: "portfolio055.vercel.app",
      url: "https://portfolio055.vercel.app/",
      note: "Muhammad Hashim portfolio",
      kind: "external",
    },
    {
      label: "GitHub (Developer Profile)",
      value: "github.com/HashimDev1",
      url: "https://github.com/HashimDev1",
      note: "Personal developer profile — not the NetShare repository",
      kind: "external",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/muhammad-hashim-82518b280",
      url: "https://www.linkedin.com/in/muhammad-hashim-82518b280",
      note: "Connect with Muhammad Hashim",
      kind: "external",
    },
  ],

  printAssets: {
    cardPng: "/print/netshare/netshare-mini-card.png",
    cardPdf: "/print/netshare/netshare-mini-card.pdf",
    qrPng: "/print/netshare/netshare-project-qr.png",
    qrSvg: "/print/netshare/netshare-project-qr.svg",
  },
};
