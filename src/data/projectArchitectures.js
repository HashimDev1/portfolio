/**
 * Verified, data-driven architecture visualizations and engineering decisions
 * for every portfolio case study.
 *
 * Status taxonomy:
 * - "implemented": Verified working in repository / tested builds
 * - "optional": Optional runtime service with graceful fallback when absent
 * - "sandbox": Integrated against sandbox / manual test flows (not live production billing)
 * - "gated": Feature-flagged disabled-by-default or fail-closed pending safety hardening
 * - "static": Curated client-side dataset (no live backend stream)
 */

export const STATUS_META = {
  implemented: {
    label: "Implemented",
    dotColor: "#22C55E",
    textColor: "#86EFAC",
    bg: "rgba(34, 197, 94, 0.12)",
    border: "rgba(34, 197, 94, 0.30)",
  },
  optional: {
    label: "Optional / Fallback",
    dotColor: "#38BDF8",
    textColor: "#7DD3FC",
    bg: "rgba(56, 189, 248, 0.12)",
    border: "rgba(56, 189, 248, 0.30)",
  },
  sandbox: {
    label: "Sandbox / Manual",
    dotColor: "#F59E0B",
    textColor: "#FCD34D",
    bg: "rgba(245, 158, 11, 0.12)",
    border: "rgba(245, 158, 11, 0.30)",
  },
  gated: {
    label: "Feature-Gated",
    dotColor: "#A1A1AA",
    textColor: "#D4D4D8",
    bg: "rgba(161, 161, 170, 0.12)",
    border: "rgba(161, 161, 170, 0.28)",
  },
  static: {
    label: "Static Dataset",
    dotColor: "#8B5CF6",
    textColor: "#C4B5FD",
    bg: "rgba(139, 92, 246, 0.14)",
    border: "rgba(139, 92, 246, 0.30)",
  },
};

export const EDGE_KIND_META = {
  core: {
    label: "Core Data / API Flow",
    color: "#38BDF8",
  },
  ai: {
    label: "AI / Intelligent Processing",
    color: "#8B5CF6",
  },
  result: {
    label: "Verified Outcome / Settlement",
    color: "#22C55E",
  },
};

export const projectArchitectures = {
  netshare: {
    summary: {
      eyebrow: "Distributed Web Intelligence",
      problem:
        "Checking how a website loads and behaves from real regional networks instead of a single cloud data center.",
      interaction:
        "Clients submit an authorized URL check in the web portal; opted-in Android nodes execute constrained GET probes over peer data channels and return verified evidence.",
      technicalHighlight:
        "Dual-plane Socket.IO signaling + WebRTC P2P execution with Android VpnService guardrails and feature-gated modules.",
    },
    views: {
      howItWorks: {
        title: "Customer & Node Journey",
        subtitle:
          "How a website check moves from client request through a participating Android device back to actionable results.",
        motif: "distributed",
        nodes: [
          {
            id: "client-create",
            label: "1. Client Submits Check",
            sublabel: "Web Portal",
            role: "Customer Input",
            status: "implemented",
            protocol: "HTTPS Portal",
            x: 115,
            y: 165,
            summary:
              "A business owner enters a target URL and selects a supported test type: Performance, Accessibility, or Localization.",
            responsibilities: [
              "Validates target URL format and ownership/safety rules before queuing",
              "Checks prepaid wallet credit balance before dispatch",
              "Creates a trackable task record for live status updates",
            ],
          },
          {
            id: "platform-coordinate",
            label: "2. Platform Coordinates",
            sublabel: "Dispatch & Matching",
            role: "Task Orchestrator",
            status: "implemented",
            protocol: "REST + Queue",
            x: 345,
            y: 165,
            summary:
              "The backend validates the task, selects an eligible online node device, and pairs client and node safely.",
            responsibilities: [
              "Screens out SSRF, private IPs, and disallowed URL patterns",
              "Matches online mobile nodes honoring consent, battery, and Wi-Fi rules",
              "Negotiates session establishment without exposing personal identities",
            ],
          },
          {
            id: "node-execute",
            label: "3. Node Runs Probe",
            sublabel: "Android Device",
            role: "Opted-In Execution",
            status: "implemented",
            protocol: "GET-Only Sandbox",
            x: 590,
            y: 165,
            summary:
              "An opted-in NetShare Node Android phone runs a read-only GET check and captures timing, status, headers, and locale output.",
            responsibilities: [
              "Requires explicit user consent, minimum battery, and charging/Wi-Fi policy",
              "Restricts checks to lightweight GET requests (4s hard timeout per URL)",
              "Operates strictly within Android VpnService and sandbox rules",
            ],
          },
          {
            id: "evidence-return",
            label: "4. Verified Evidence",
            sublabel: "Result & Settlement",
            role: "Quality & Credits",
            status: "implemented",
            protocol: "Encrypted Result",
            x: 830,
            y: 165,
            summary:
              "Measured latency, status code, accessibility audit flags, and network metrics return to the platform and credit the node.",
            responsibilities: [
              "Validates payload integrity before releasing task completion",
              "Applies 70% node / 30% platform double-entry credit settlement",
              "Writes verifiable audit logs for transparent billing history",
            ],
          },
          {
            id: "client-report",
            label: "5. Actionable Report",
            sublabel: "Client Dashboard",
            role: "Customer Outcome",
            status: "implemented",
            protocol: "Live UI",
            x: 470,
            y: 365,
            summary:
              "The customer inspects regional response metrics, accessibility diagnostics, and response breakdown in one screen.",
            responsibilities: [
              "Displays response timing, HTTP status, and regional observations",
              "Separates measured results from optional AI-assisted interpretation",
              "Preserves downloadable diagnostic snapshots per run",
            ],
          },
          {
            id: "ai-analysis",
            label: "6. AI Analysis",
            sublabel: "Optional Assistant",
            role: "Intelligent Diagnostics",
            status: "optional",
            protocol: "Multi-Provider AI",
            x: 750,
            y: 365,
            summary:
              "When enabled with configured API keys, an AI analysis step summarizes technical anomalies into clear fixes.",
            responsibilities: [
              "Routes diagnostic summaries through Gemini, Groq, Workers AI, or Cohere",
              "Translates raw headers and accessibility warnings into prioritized steps",
              "Never alters or fabricates raw node measurements",
            ],
          },
        ],
        edges: [
          { id: "nh-1", from: "client-create", to: "platform-coordinate", kind: "core", label: "Create task" },
          { id: "nh-2", from: "platform-coordinate", to: "node-execute", kind: "core", label: "Dispatched job" },
          { id: "nh-3", from: "node-execute", to: "evidence-return", kind: "result", label: "Probe metrics" },
          { id: "nh-4", from: "evidence-return", to: "client-report", kind: "result", label: "Verified report" },
          { id: "nh-5", from: "evidence-return", to: "ai-analysis", kind: "ai", label: "Summarize findings", optional: true },
          { id: "nh-6", from: "ai-analysis", to: "client-report", kind: "ai", label: "Plain-English brief", optional: true },
        ],
        steps: [
          {
            id: "nh-step-1",
            title: "Client defines an authorized check",
            subtitle: "Web Portal → Orchestrator",
            description:
              "A client opens NetShare, chooses Performance, Accessibility, or Localization checks, and submits a public URL.",
            activeNodes: ["client-create", "platform-coordinate"],
            activeEdges: ["nh-1"],
            focusNode: "client-create",
            payloadExample: "Illustrative check request: { checkType: 'localization', targetUrl: 'https://example-store.com', regionPref: 'PK' }",
          },
          {
            id: "nh-step-2",
            title: "Eligibility screening & node pairing",
            subtitle: "Dispatch & Matching",
            description:
              "The coordinator confirms wallet balance, blocks internal/private IP ranges, and picks an idle Android device that passes consent rules.",
            activeNodes: ["platform-coordinate", "node-execute"],
            activeEdges: ["nh-2"],
            focusNode: "platform-coordinate",
            payloadExample: "Illustrative match: { nodeEligible: true, wifiOnly: true, batteryPct: 84, timeoutMs: 4000 }",
          },
          {
            id: "nh-step-3",
            title: "Constrained GET probe & settlement",
            subtitle: "Android Node → Evidence",
            description:
              "The mobile node runs a read-only GET request, returns status and timing telemetry, and earns 70% of the task credit.",
            activeNodes: ["node-execute", "evidence-return"],
            activeEdges: ["nh-3"],
            focusNode: "node-execute",
            payloadExample: "Illustrative probe result: { httpStatus: 200, ttfbMs: 312, region: 'Lahore-PK', ledgerSplit: '70/30' }",
          },
          {
            id: "nh-step-4",
            title: "Results delivered with optional AI brief",
            subtitle: "Evidence → Client Dashboard",
            description:
              "Verified measurements appear in the client portal alongside optional AI-assisted recommendations when provider keys are configured.",
            activeNodes: ["evidence-return", "ai-analysis", "client-report"],
            activeEdges: ["nh-4", "nh-5", "nh-6"],
            focusNode: "client-report",
            payloadExample: "Illustrative summary: 'Region PK returned localized PKR headers in 312ms; 2 ARIA contrast warnings flagged.'",
          },
        ],
      },
      systemArchitecture: {
        title: "Distributed System Architecture",
        subtitle:
          "Separating control signaling from peer-to-peer WebRTC execution, optional queuing/ML helpers, and feature-gated probes.",
        motif: "distributed",
        nodes: [
          {
            id: "react-portal",
            label: "React Client Portal",
            sublabel: "Vite + Tailwind UI",
            role: "Control & Reporting UI",
            status: "implemented",
            protocol: "HTTPS / WSS",
            x: 100,
            y: 120,
            summary:
              "Single-page web application for task creation, credit top-ups, live progress inspection, and intelligence reports.",
            responsibilities: [
              "Submits test payloads to REST API endpoints with JWT auth",
              "Maintains real-time Socket.IO listener for signaling & task updates",
              "Renders verified task telemetry and manual billing upload flows",
            ],
          },
          {
            id: "express-api",
            label: "Node.js / Express API",
            sublabel: "Orchestration + Auth",
            role: "Core Backend",
            status: "implemented",
            protocol: "REST + JWT",
            x: 355,
            y: 120,
            summary:
              "Central orchestration service handling authentication, SSRF guardrails, double-entry ledger writes, and routing.",
            responsibilities: [
              "Coordinates task lifecycle, escrow holds, and 70/30 settlement ledger",
              "Enforces feature flags (disabling gated capabilities fail-closed in prod)",
              "Routes fallback cloud execution when P2P node pool is unavailable",
            ],
          },
          {
            id: "socketio-webrtc",
            label: "Socket.IO + WebRTC",
            sublabel: "Signaling & DataChannel",
            role: "Transport Plane",
            status: "implemented",
            protocol: "WSS + DTLS/SCTP",
            x: 615,
            y: 120,
            summary:
              "Socket.IO handles SDP/ICE peer signaling while WebRTC DataChannels carry direct encrypted task envelopes and results.",
            responsibilities: [
              "Establishes ephemeral peer data channels without relaying heavy payloads",
              "Detects disconnect/timeout at 4s probe bounds and triggers retry/fallback",
              "Keeps Android node heartbeats and capability flags synchronized",
            ],
          },
          {
            id: "android-node",
            label: "Android Node App",
            sublabel: "Kotlin + VpnService",
            role: "Edge Execution Node",
            status: "implemented",
            protocol: "WebRTC + TUN",
            x: 875,
            y: 120,
            summary:
              "Physical Android 15 baselined application running foreground consent controls, battery/Wi-Fi policy, and HTTP probes.",
            responsibilities: [
              "Enforces user opt-in toggle, battery floor, and Wi-Fi preference",
              "Executes GET-only performance, accessibility, and localization probes",
              "Isolates proxy/tunnel operations via Android VpnService APIs",
            ],
          },
          {
            id: "mongodb-atlas",
            label: "MongoDB Persistence",
            sublabel: "Replica Set",
            role: "Primary Store",
            status: "implemented",
            protocol: "Mongoose ODM",
            x: 100,
            y: 350,
            summary:
              "Stores users, node registrations, task records, double-entry ledger transactions, and audit logs inside replica-set transactions.",
            responsibilities: [
              "Guarantees atomic wallet debit and node payout ledger entries",
              "Persists historical test reports and payment review statuses",
              "Indexes node availability and reputation records",
            ],
          },
          {
            id: "redis-bullmq",
            label: "Redis + BullMQ",
            sublabel: "With Memory Fallback",
            role: "Optional Queue",
            status: "optional",
            protocol: "TCP / In-Memory",
            x: 355,
            y: 350,
            summary:
              "When configured (REQUIRE_REDIS=true), BullMQ manages queued retries; otherwise the backend falls back cleanly to in-memory dispatch.",
            responsibilities: [
              "Prevents infrastructure crash on lightweight deployments without Redis",
              "Handles delayed scheduling and bounded retry backoff when active",
              "Supports uptime monitor jobs when toggled enabled",
            ],
          },
          {
            id: "ai-ml-services",
            label: "AI & ML Services",
            sublabel: "Flask ML + AI Providers",
            role: "Optional Intelligence",
            status: "optional",
            protocol: "HTTP / JSON",
            x: 615,
            y: 350,
            summary:
              "Optional Python Flask scikit-learn node ranker (with JS scoring fallback) plus multi-provider LLM research/diagnostic summarization.",
            responsibilities: [
              "Scores node reliability using latency and completion signals",
              "Falls back to deterministic JS rule scoring if Flask service is offline",
              "Synthesizes client findings via Gemini, Groq, Workers AI, or Cohere",
            ],
          },
          {
            id: "payments-gated",
            label: "Payments, Email & Gated Probes",
            sublabel: "Safepay / Resend / Flagged",
            role: "External & Flagged",
            status: "sandbox",
            protocol: "HTTPS APIs",
            x: 875,
            y: 350,
            summary:
              "Includes Sandbox Safepay + Manual Bank receipt upload, HTTPS Resend/Brevo email delivery, and fail-closed gated headless probes.",
            responsibilities: [
              "Runs Safepay checkout in sandbox alongside manual bank slip approval",
              "Uses HTTPS Resend/Brevo APIs to bypass Render SMTP port restrictions",
              "Keeps headless Chromium and e-commerce monitors fail-closed (disabled by default)",
            ],
          },
        ],
        edges: [
          { id: "ns-1", from: "react-portal", to: "express-api", kind: "core", label: "REST API calls" },
          { id: "ns-2", from: "express-api", to: "socketio-webrtc", kind: "core", label: "Dispatch + SDP" },
          { id: "ns-3", from: "socketio-webrtc", to: "android-node", kind: "core", label: "WebRTC DataChannel" },
          { id: "ns-4", from: "android-node", to: "express-api", kind: "result", label: "Signed evidence" },
          { id: "ns-5", from: "express-api", to: "mongodb-atlas", kind: "result", label: "Ledger & tasks" },
          { id: "ns-6", from: "express-api", to: "redis-bullmq", kind: "core", label: "Queue (if configured)", optional: true },
          { id: "ns-7", from: "express-api", to: "ai-ml-services", kind: "ai", label: "Node rank / AI brief", optional: true },
          { id: "ns-8", from: "express-api", to: "payments-gated", kind: "core", label: "Sandbox / Email" },
        ],
        steps: [
          {
            id: "ns-step-1",
            title: "Control plane submission & ledger escrow",
            subtitle: "React Portal → Express → MongoDB",
            description:
              "Client submits a task over REST. Express validates URL safety, reserves credits inside a MongoDB replica-set transaction, and queues dispatch.",
            activeNodes: ["react-portal", "express-api", "mongodb-atlas"],
            activeEdges: ["ns-1", "ns-5"],
            focusNode: "express-api",
            payloadExample: "Illustrative API flow: POST /api/tasks -> SSRF check OK -> MongoDB session escrow committed",
          },
          {
            id: "ns-step-2",
            title: "Signaling & WebRTC peer establishment",
            subtitle: "Express → Socket.IO → Android Node",
            description:
              "When P2P execution is chosen (backed by optional ML/rule ranking), Socket.IO exchanges SDP/ICE candidates so client and node connect over WebRTC.",
            activeNodes: ["express-api", "socketio-webrtc", "android-node", "ai-ml-services"],
            activeEdges: ["ns-2", "ns-3", "ns-7"],
            focusNode: "socketio-webrtc",
            payloadExample: "Illustrative signal: socket.emit('task:offer', { peerId: 'node_81', channel: 'webrtc-dc' })",
          },
          {
            id: "ns-step-3",
            title: "Edge probe execution & 70/30 ledger settlement",
            subtitle: "Android Node → Express → MongoDB",
            description:
              "Android executes GET-only probes (performance/a11y/localization) within a 4s timeout, returns evidence, and triggers atomic 70/30 credit settlement.",
            activeNodes: ["android-node", "express-api", "mongodb-atlas"],
            activeEdges: ["ns-4", "ns-5"],
            focusNode: "android-node",
            payloadExample: "Illustrative settlement: { taskStatus: 'completed', nodeCredit: 0.70, platformFee: 0.30 }",
          },
          {
            id: "ns-step-4",
            title: "Optional AI analysis & strict feature gates",
            subtitle: "AI Providers + Sandbox/Flagged Modules",
            description:
              "Optional LLM providers generate client briefs, Safepay stays in Sandbox alongside manual receipts, and risky headless probes stay gated off by default.",
            activeNodes: ["ai-ml-services", "payments-gated", "redis-bullmq"],
            activeEdges: ["ns-6", "ns-7", "ns-8"],
            focusNode: "payments-gated",
            payloadExample: "Production flags: BROWSER_PAGE_INSPECT_ENABLED=false | SAFEPAY_MODE=sandbox | REQUIRE_REDIS=false",
          },
        ],
      },
      deviceParticipation: {
        title: "NetShare Node: Device Participation Lifecycle",
        subtitle:
          "How the Android companion node protects device owners with strict policy checks before accepting a single probe.",
        motif: "sync",
        nodes: [
          {
            id: "user-consent",
            label: "Explicit Opt-In Toggle",
            sublabel: "Foreground Notification",
            role: "Owner Control",
            status: "implemented",
            protocol: "Android UI",
            x: 130,
            y: 230,
            summary:
              "Node owners manually start or pause sharing at any time, backed by a persistent Android foreground service notification.",
            responsibilities: [
              "Zero silent background startup without user action",
              "Displays real-time active state, earnings ledger, and network policy",
              "Instant revoke stops pending peer offers cleanly",
            ],
          },
          {
            id: "policy-gate",
            label: "Local Safety Guard",
            sublabel: "Battery + Wi-Fi Rules",
            role: "Resource Protection",
            status: "implemented",
            protocol: "Device Telemetry",
            x: 375,
            y: 140,
            summary:
              "Enforces minimum battery threshold, optional Wi-Fi-only restriction, and foreground heartbeat monitoring.",
            responsibilities: [
              "Declines tasks automatically if battery drops below owner threshold",
              "Skips cellular execution when Wi-Fi-only safeguard is enabled",
              "Reports accurate readiness status back to coordinator",
            ],
          },
          {
            id: "vpn-tunnel",
            label: "VpnService / TUN Guard",
            sublabel: "Android 15 Baselined",
            role: "Network Sandbox",
            status: "implemented",
            protocol: "Kotlin / VpnService",
            x: 375,
            y: 330,
            summary:
              "Kotlin networking layer inspected and baselined on physical hardware (OPPO CPH2725 Android 15) for controlled execution.",
            responsibilities: [
              "Constrains probe methods to approved GET requests",
              "Enforces hard 4-second per-target timeout against hanging sockets",
              "Isolates proxy routing permissions through OS-sanctioned VpnService",
            ],
          },
          {
            id: "probe-runner",
            label: "Probe Worker",
            sublabel: "Perf / A11y / Locale",
            role: "Verified Tests",
            status: "implemented",
            protocol: "HTTP GET",
            x: 640,
            y: 230,
            summary:
              "Executes lightweight page fetch, timing measurement, and structural inspection returning concise telemetry payloads.",
            responsibilities: [
              "Captures DNS/connect/TTFB timings and HTTP response metadata",
              "Extracts lightweight DOM headings/alt/lang cues for accessibility checks",
              "Drops raw sensitive cookies or private headers before reporting",
            ],
          },
          {
            id: "node-ledger",
            label: "Credit Settlement",
            sublabel: "70% Node Share",
            role: "Verified Payout",
            status: "implemented",
            protocol: "Ledger API",
            x: 860,
            y: 230,
            summary:
              "Valid evidence triggers an immutable credit transaction to the owner's balance shown directly inside the mobile app.",
            responsibilities: [
              "Prevents duplicate rewards on retried requests using idempotency keys",
              "Displays verified per-task earnings log in Android UI",
              "Tracks payout requests through admin-verified settlement",
            ],
          },
        ],
        edges: [
          { id: "nd-1", from: "user-consent", to: "policy-gate", kind: "core", label: "Opted-in" },
          { id: "nd-2", from: "user-consent", to: "vpn-tunnel", kind: "core", label: "Activate guard" },
          { id: "nd-3", from: "policy-gate", to: "probe-runner", kind: "core", label: "Policy pass" },
          { id: "nd-4", from: "vpn-tunnel", to: "probe-runner", kind: "core", label: "Constrained GET" },
          { id: "nd-5", from: "probe-runner", to: "node-ledger", kind: "result", label: "70% credit" },
        ],
        steps: [
          {
            id: "nd-step-1",
            title: "Owner enables sharing with local policy limits",
            subtitle: "User Consent → Battery & Wi-Fi Gate",
            description:
              "Sharing stays off until the device owner starts the node service and confirms battery/Wi-Fi boundaries.",
            activeNodes: ["user-consent", "policy-gate"],
            activeEdges: ["nd-1"],
            focusNode: "user-consent",
            payloadExample: "Device state: { nodeActive: true, wifiOnly: true, minBattery: 30 }",
          },
          {
            id: "nd-step-2",
            title: "Constrained network envelope executes GET probe",
            subtitle: "VpnService Sandbox → Probe Worker",
            description:
              "Incoming tasks pass policy verification and execute through a strict 4-second GET-only runner.",
            activeNodes: ["policy-gate", "vpn-tunnel", "probe-runner"],
            activeEdges: ["nd-2", "nd-3", "nd-4"],
            focusNode: "probe-runner",
            payloadExample: "Probe bounds: { method: 'GET', timeoutMs: 4000, verifiedOn: 'Android 15 Hardware' }",
          },
          {
            id: "nd-step-3",
            title: "Verified evidence settles 70% node credit",
            subtitle: "Probe Worker → Credit Ledger",
            description:
              "Once evidence passes coordinator validation, the node account receives 70% of the job value in its ledger.",
            activeNodes: ["probe-runner", "node-ledger"],
            activeEdges: ["nd-5"],
            focusNode: "node-ledger",
            payloadExample: "Ledger entry: { role: 'NODE_REWARD', sharePct: 70, idempotent: true }",
          },
        ],
      },
    },
    engineeringDecisions: [
      {
        id: "ns-dec-1",
        title: "Separating Socket.IO Signaling from WebRTC DataChannels",
        tag: "Network Architecture",
        challenge:
          "Routing every task payload and probe response through a central HTTP/WebSocket broker creates server bottlenecks and exposes centralized relay failure modes.",
        decision:
          "Use Socket.IO strictly as a lightweight control and SDP/ICE signaling channel, while upgrading active client-node transfers onto peer WebRTC DataChannels with automatic cloud fallback.",
        benefit:
          "Keeps orchestration latency low, reduces payload relay pressure on the Express API, and allows direct peer evidence streaming when NAT traversal succeeds.",
        tradeOff:
          "Requires NAT/STUN/TURN resilience and clean fallback to cloud execution whenever strict corporate firewalls block peer UDP channels.",
      },
      {
        id: "ns-dec-2",
        title: "Double-Entry Replica-Set Ledger & Strict Feature Gating",
        tag: "Financial & Safety Integrity",
        challenge:
          "Distributed node rewards and open web probes carry two distinct risks: balance drift under concurrent jobs and abuse of unguarded browser/fetch capabilities.",
        decision:
          "Wrap escrow holds and 70/30 node payouts inside MongoDB replica-set transactions, and keep sensitive probes (browser page inspection, uptime monitors, e-commerce monitors) fail-closed behind disabled-by-default env flags.",
        benefit:
          "Prevents negative balances or duplicate payouts under retries, and eliminates unsafe execution paths in production until dedicated egress isolation is active.",
        tradeOff:
          "Replica-set transactions require MongoDB cluster topology locally/in production, and advanced probe modules remain intentionally locked until hardened.",
      },
      {
        id: "ns-dec-3",
        title: "Graceful Dependency Fallbacks (Redis Optional, ML Optional)",
        tag: "Operational Resilience",
        challenge:
          "Requiring Redis, BullMQ, and a separate Python scikit-learn container to all be healthy creates fragile deployments and blocks smaller cloud environments.",
        decision:
          "Build explicit runtime fallbacks: in-memory dispatch queues when REQUIRE_REDIS is false, deterministic JS node scoring when Flask ML is unreachable, and HTTPS email APIs (Resend/Brevo) to bypass blocked SMTP ports.",
        benefit:
          "The core distributed testing loop operates reliably on standard Node deployments while automatically unlocking queued persistence and ML scoring when configured.",
        tradeOff:
          "In-memory fallback queues do not survive hard process restarts, making Redis advisable for high-concurrency production workloads.",
      },
    ],
  },

  "smart-repair-marketplace": {
    summary: {
      eyebrow: "Two-Sided Service Marketplace",
      problem:
        "Home and appliance repairs suffer from opaque pricing, scattered quotes over phone calls, and no clear job status tracking.",
      interaction:
        "Customers post issue details (or run an AI estimate in the Flutter companion), compare itemized vendor bids, select a technician, and track work to completion.",
      technicalHighlight:
        "Role-guarded MERN marketplace API with Multer photo uploads, bidding workflow, and optional Flutter + Gemini diagnostic companion.",
    },
    views: {
      howItWorks: {
        title: "Customer & Technician Job Flow",
        subtitle:
          "How a repair request moves from problem description and competing offers to verified completion.",
        motif: "marketplace",
        nodes: [
          {
            id: "cust-post",
            label: "1. Customer Posts Issue",
            sublabel: "Photo + Description",
            role: "Customer",
            status: "implemented",
            protocol: "Web / Mobile",
            x: 115,
            y: 185,
            summary:
              "The customer describes the repair problem, uploads photos of the fault, and publishes the job to verified repairers.",
            responsibilities: [
              "Uploads fault images via multipart upload for accurate remote inspection",
              "Optionally runs Gemini diagnostic guidance in the Flutter companion app",
              "Publishes structured location and category metadata",
            ],
          },
          {
            id: "vendor-bid",
            label: "2. Vendors Submit Bids",
            sublabel: "Transparent Quotes",
            role: "Repair Professionals",
            status: "implemented",
            protocol: "Applications API",
            x: 345,
            y: 185,
            summary:
              "Available repair technicians review open marketplace jobs and submit itemized price quotes and turnaround notes.",
            responsibilities: [
              "Browses active category jobs without exposed private customer contact info",
              "Submits clear estimated cost and service scope before hiring",
              "Builds marketplace credibility via completed rating history",
            ],
          },
          {
            id: "cust-select",
            label: "3. Customer Selects Offer",
            sublabel: "Side-by-Side Compare",
            role: "Decision Point",
            status: "implemented",
            protocol: "Marketplace State",
            x: 590,
            y: 185,
            summary:
              "The customer compares quotes, vendor ratings, and service notes, then awards the job to one chosen repairer.",
            responsibilities: [
              "Accepting one bid transitions job status to Assigned / Accepted",
              "Closes open bidding so conflicting offers do not get double-booked",
              "Unlocks coordinated job execution workflow",
            ],
          },
          {
            id: "repair-exec",
            label: "4. Work & COD Settlement",
            sublabel: "Progress Milestones",
            role: "Service Delivery",
            status: "implemented",
            protocol: "Job + Payment API",
            x: 840,
            y: 185,
            summary:
              "The technician performs the repair, updates progress milestones, and records cash-on-delivery or offline settlement.",
            responsibilities: [
              "Moves job cleanly from In Progress to Completed states",
              "Records payment confirmation inside the platform ledger",
              "Prevents premature completion reviews before work is marked finished",
            ],
          },
          {
            id: "rating-loop",
            label: "5. Verified Rating",
            sublabel: "Reputation Loop",
            role: "Trust Signal",
            status: "implemented",
            protocol: "Ratings API",
            x: 590,
            y: 365,
            summary:
              "After completion, the customer leaves a verified rating that informs future hiring decisions across the marketplace.",
            responsibilities: [
              "Ties reviews strictly to completed job records",
              "Aggregates vendor ratings back onto public profiles",
            ],
          },
        ],
        edges: [
          { id: "rm-1", from: "cust-post", to: "vendor-bid", kind: "core", label: "Open listing" },
          { id: "rm-2", from: "vendor-bid", to: "cust-select", kind: "core", label: "Competing quotes" },
          { id: "rm-3", from: "cust-select", to: "repair-exec", kind: "core", label: "Award job" },
          { id: "rm-4", from: "repair-exec", to: "rating-loop", kind: "result", label: "Completed" },
          { id: "rm-5", from: "rating-loop", to: "vendor-bid", kind: "result", label: "Trust score" },
        ],
        steps: [
          {
            id: "rm-step-1",
            title: "Customer publishes a documented repair job",
            subtitle: "Customer → Marketplace Pool",
            description:
              "Instead of blind phone quotes, customers attach fault descriptions and images so technicians bid accurately.",
            activeNodes: ["cust-post", "vendor-bid"],
            activeEdges: ["rm-1"],
            focusNode: "cust-post",
            payloadExample: "Illustrative job: { category: 'Appliance', title: 'Inverter AC PCB Fault', images: ['/uploads/ac-1.jpg'] }",
          },
          {
            id: "rm-step-2",
            title: "Vendors submit transparent offers & customer awards job",
            subtitle: "Vendors → Customer Selection",
            description:
              "Technicians propose itemized quotes; the customer weighs price against rating history and selects one winning bid.",
            activeNodes: ["vendor-bid", "cust-select"],
            activeEdges: ["rm-2"],
            focusNode: "cust-select",
            payloadExample: "Illustrative award: { selectedVendorId: 'ven_14', quotePKR: 4500, otherBidsClosed: true }",
          },
          {
            id: "rm-step-3",
            title: "Guided repair execution & COD payment logging",
            subtitle: "Repair Delivery → Payment",
            description:
              "Job state transitions through active repair and completion while tracking COD/offline payment status cleanly.",
            activeNodes: ["cust-select", "repair-exec"],
            activeEdges: ["rm-3"],
            focusNode: "repair-exec",
            payloadExample: "Illustrative state: { jobStatus: 'COMPLETED', paymentMethod: 'COD', confirmed: true }",
          },
          {
            id: "rm-step-4",
            title: "Verified review closes the trust loop",
            subtitle: "Completed Job → Vendor Reputation",
            description:
              "Customer feedback updates vendor ratings, helping future customers choose dependable local technicians.",
            activeNodes: ["repair-exec", "rating-loop", "vendor-bid"],
            activeEdges: ["rm-4", "rm-5"],
            focusNode: "rating-loop",
            payloadExample: "Illustrative review: { stars: 5, jobVerified: true, vendorAvgUpdated: 4.8 }",
          },
        ],
      },
      systemArchitecture: {
        title: "MERN Marketplace & Companion Mobile Architecture",
        subtitle:
          "Combining a modular Express REST API for web operations with an optional Flutter + Firebase + Gemini diagnostic companion.",
        motif: "marketplace",
        nodes: [
          {
            id: "react-client",
            label: "React Web Client",
            sublabel: "Customer & Vendor UI",
            role: "Web Frontend",
            status: "implemented",
            protocol: "HTTPS / JWT",
            x: 115,
            y: 135,
            summary:
              "Responsive React web interface routing Customers and Vendors to distinct job posting, bidding, and work dashboards.",
            responsibilities: [
              "Maintains authenticated session tokens and role-conditional navigation",
              "Uploads multipart job photos directly to Express Multer endpoints",
              "Renders live bid comparisons and job milestone transitions",
            ],
          },
          {
            id: "express-routes",
            label: "Express REST Core",
            sublabel: "7 Domain Routers",
            role: "Backend Server",
            status: "implemented",
            protocol: "Node.js + Express",
            x: 375,
            y: 135,
            summary:
              "Organized into dedicated domain routers: /auth, /jobs, /applications, /marketplace, /vendors, /payments, and /ratings.",
            responsibilities: [
              "Applies JWT verification and strict ownership/role checks per route",
              "Handles job photo disk uploads served statically via /uploads",
              "Coordinates atomic bid acceptance and job lifecycle state rules",
            ],
          },
          {
            id: "mongodb-core",
            label: "MongoDB + Mongoose",
            sublabel: "Users, Jobs, Bids",
            role: "Primary Persistence",
            status: "implemented",
            protocol: "Mongoose ODM",
            x: 645,
            y: 135,
            summary:
              "Persists role accounts, repair listings, competing bid applications, payment statuses, and completion ratings.",
            responsibilities: [
              "Enforces relational references between Customer, Vendor, Job, and Bid",
              "Prevents duplicate applications or orphaned rating records",
              "Tracks status history for dispute-free fulfillment",
            ],
          },
          {
            id: "flutter-firebase",
            label: "Flutter + Firebase App",
            sublabel: "Companion Client",
            role: "Mobile Companion",
            status: "optional",
            protocol: "Cloud Firestore",
            x: 245,
            y: 350,
            summary:
              "Separate Flutter mobile build backed by Firebase Auth and Cloud Firestore with client-side validation helpers.",
            responsibilities: [
              "Validates 11-digit Pakistani phone numbers and Levenshtein email typos",
              "Syncs mobile repair intake and status changes with Firestore",
              "Provides native mobile camera/intake ergonomics",
            ],
          },
          {
            id: "gemini-diag",
            label: "Gemini 1.5 Flash",
            sublabel: "PKR Cost & Triage",
            role: "AI Diagnostics",
            status: "optional",
            protocol: "Google AI SDK",
            x: 565,
            y: 350,
            summary:
              "Optional AI triage integrated in the mobile intake flow to suggest root causes and private PKR cost ranges before posting.",
            responsibilities: [
              "Translates vague customer symptom text into clearer job briefs",
              "Generates private baseline PKR cost expectations before bidding",
              "Never overrides actual human repairer quotes",
            ],
          },
        ],
        edges: [
          { id: "srm-1", from: "react-client", to: "express-routes", kind: "core", label: "JWT + Multer" },
          { id: "srm-2", from: "express-routes", to: "mongodb-core", kind: "result", label: "State & persistence" },
          { id: "srm-3", from: "flutter-firebase", to: "gemini-diag", kind: "ai", label: "Symptom triage", optional: true },
          { id: "srm-4", from: "gemini-diag", to: "flutter-firebase", kind: "ai", label: "Private PKR guide", optional: true },
        ],
        steps: [
          {
            id: "srm-step-1",
            title: "Domain-partitioned Express REST architecture",
            subtitle: "React Client → 7 Modular Routers",
            description:
              "Jobs, bids (/applications), vendors, payments, and ratings live in isolated routers rather than monolithic endpoints.",
            activeNodes: ["react-client", "express-routes"],
            activeEdges: ["srm-1"],
            focusNode: "express-routes",
            payloadExample: "Mounted routes: /auth, /jobs, /applications, /marketplace, /vendors, /payments, /ratings",
          },
          {
            id: "srm-step-2",
            title: "Role-checked bidding & job progression",
            subtitle: "Express → MongoDB",
            description:
              "Ownership middleware ensures only Vendors bid, only the owning Customer accepts a bid, and ratings require Completed status.",
            activeNodes: ["express-routes", "mongodb-core"],
            activeEdges: ["srm-2"],
            focusNode: "mongodb-core",
            payloadExample: "Guard check: req.user.id === job.customerId && job.status === 'OPEN'",
          },
          {
            id: "srm-step-3",
            title: "Companion Flutter + Gemini pre-listing guidance",
            subtitle: "Mobile Companion ↔ Gemini 1.5 Flash",
            description:
              "In the mobile companion, Gemini helps customers articulate symptoms and gauge expected PKR ranges privately before inviting offers.",
            activeNodes: ["flutter-firebase", "gemini-diag"],
            activeEdges: ["srm-3", "srm-4"],
            focusNode: "gemini-diag",
            payloadExample: "Illustrative mobile check: { emailTypoCaught: 'gmial.com -> gmail.com', aiEstimatePKR: '3,500-5,000' }",
          },
        ],
      },
    },
    engineeringDecisions: [
      {
        id: "rm-dec-1",
        title: "Splitting Domain Routers Across 7 Bounded Controllers",
        tag: "Backend Modularity",
        challenge:
          "Service marketplaces blur job posting, contractor bidding, payment confirmation, and reviews—often causing tangled authorization bugs when placed in a single controller.",
        decision:
          "Divide backend capabilities into dedicated Express routers (/jobs, /applications, /marketplace, /vendors, /payments, /ratings) with explicit role guards per action.",
        benefit:
          "Customers cannot alter vendor profiles or fake bids, and vendors cannot prematurely trigger completion ratings.",
        tradeOff:
          "Requires coordinated cross-collection updates when accepting a bid simultaneously locks competing applications.",
      },
      {
        id: "rm-dec-2",
        title: "AI Cost Guidance Kept Private Before Bidding",
        tag: "Marketplace Fairness",
        challenge:
          "Displaying an automated estimate publicly on a listing anchors vendor quotes artificially too low or lets technicians game the cap.",
        decision:
          "Surface Gemini 1.5 Flash triage and PKR range estimates privately to the customer inside intake rather than publishing an algorithmic price ceiling on open bids.",
        benefit:
          "Customers enter negotiations informed without distorting honest local repairer pricing.",
        tradeOff:
          "AI repair estimates are advisory only and depend on external API key availability in the mobile build.",
      },
      {
        id: "rm-dec-3",
        title: "Input Hygiene at Intake (Phone Format & Email Typo Guards)",
        tag: "Conversion Quality",
        challenge:
          "Local service users frequently mistype email domains or submit inconsistent Pakistani mobile formats, breaking technician callbacks.",
        decision:
          "Enforce strict 11-digit local phone normalization alongside Levenshtein distance checks for common email domain typos before account/job creation.",
        benefit:
          "Dramatically reduces silent contact failures between customers and dispatchable repairers.",
        tradeOff:
          "Phone format rules are tuned specifically to Pakistani numbering prefixes and would need parameterization for multi-country rollout.",
      },
    ],
  },

  agrirent: {
    summary: {
      eyebrow: "Geospatial Equipment Rental",
      problem:
        "Tractors, harvesters, and specialized attachments sit idle on neighboring farms while smallholders struggle to locate nearby machinery with verified availability.",
      interaction:
        "Farmers search nearby tractors or harvesters by GPS radius, verify conflict-free calendar dates, submit booking requests, and track owner approvals.",
      technicalHighlight:
        "MongoDB 2dsphere spatial indexing, atomic overlapping-date conflict detection, manual slip invoice auditing, and 3-role admin moderation.",
    },
    views: {
      howItWorks: {
        title: "Geospatial Rental & Booking Lifecycle",
        subtitle:
          "How farmers find nearby machinery, avoid double-bookings, and complete verified local rentals.",
        motif: "map",
        nodes: [
          {
            id: "geo-search",
            label: "1. Search Near Farm",
            sublabel: "GPS Radius Filter",
            role: "Farmer Discovery",
            status: "implemented",
            protocol: "2dsphere Query",
            x: 115,
            y: 190,
            summary:
              "Farmers filter tractors, harvesters, sprayers, or seed drills by farm proximity, machine category, and daily rental budget.",
            responsibilities: [
              "Matches machinery coordinates inside configurable km radius",
              "Calculates proximity distance alongside availability status",
              "Displays transparent daily pricing and verified machine specs",
            ],
          },
          {
            id: "conflict-check",
            label: "2. Check Availability",
            sublabel: "Zero Double-Booking",
            role: "Schedule Guard",
            status: "implemented",
            protocol: "Date Overlap Rule",
            x: 355,
            y: 190,
            summary:
              "Before a booking request enters queue, date ranges are checked against approved and active rentals to block schedule collisions.",
            responsibilities: [
              "Blocks overlapping start/end windows against confirmed bookings",
              "Allows farmers to adjust dates immediately without waiting for rejection",
              "Keeps equipment owner calendars clean and dependable",
            ],
          },
          {
            id: "owner-approve",
            label: "3. Owner Reviews Request",
            sublabel: "Approve or Decline",
            role: "Equipment Owner",
            status: "implemented",
            protocol: "Owner Action API",
            x: 605,
            y: 190,
            summary:
              "The machinery owner receives notification, inspects rental dates and location, and explicitly approves or rejects the request.",
            responsibilities: [
              "Transitions booking cleanly across Pending -> Approved -> Active -> Completed",
              "Prevents accidental unverified dispatch of expensive heavy equipment",
              "Logs clear cancellation and status timestamps",
            ],
          },
          {
            id: "payment-receipt",
            label: "4. Local Slip & Fulfillment",
            sublabel: "Easypaisa / JazzCash / Bank",
            role: "Rural-Friendly Settlement",
            status: "sandbox",
            protocol: "Manual Receipt Audit",
            x: 845,
            y: 190,
            summary:
              "Supports real rural payment realities via Easypaisa, JazzCash, or Bank transfer slip upload verified before rental closeout.",
            responsibilities: [
              "Records payment channel metadata and uploaded transaction slip",
              "Avoids blocking unbanked or cardless rural farmers behind strict Visa/Mastercard walls",
              "Maintains clear settlement state visible to farmer, owner, and admin",
            ],
          },
          {
            id: "review-dispute",
            label: "5. Reviews & Dispute Shield",
            sublabel: "Farmer Feedback + Admin",
            role: "Platform Trust",
            status: "implemented",
            protocol: "Reviews / Admin API",
            x: 480,
            y: 365,
            summary:
              "Completed rentals unlock verified farmer reviews (recalculating machine averages automatically), backed by an Admin dispute portal.",
            responsibilities: [
              "Mongoose hooks recalculate owner & equipment ratings automatically",
              "Provides an explicit /api/disputes resolution path if machinery condition is contested",
            ],
          },
        ],
        edges: [
          { id: "ag-1", from: "geo-search", to: "conflict-check", kind: "core", label: "Select dates" },
          { id: "ag-2", from: "conflict-check", to: "owner-approve", kind: "core", label: "Booking request" },
          { id: "ag-3", from: "owner-approve", to: "payment-receipt", kind: "result", label: "Approved" },
          { id: "ag-4", from: "payment-receipt", to: "review-dispute", kind: "result", label: "Completed rental" },
          { id: "ag-5", from: "review-dispute", to: "geo-search", kind: "core", label: "Updated ratings" },
        ],
        steps: [
          {
            id: "ag-step-1",
            title: "Nearby machinery discovered via spatial radius",
            subtitle: "Farmer → Nearby Tractors & Harvesters",
            description:
              "Farmers search their area by equipment type (e.g., tractor or harvester) and see closest machines ranked by distance.",
            activeNodes: ["geo-search", "conflict-check"],
            activeEdges: ["ag-1"],
            focusNode: "geo-search",
            payloadExample: "Illustrative spatial filter: { category: 'harvester', nearKm: 25, coordinates: [73.04, 33.68] }",
          },
          {
            id: "ag-step-2",
            title: "Calendar conflict check prevents double-bookings",
            subtitle: "Date Guard → Owner Approval Queue",
            description:
              "The server verifies the requested window does not overlap an already-approved rental before notifying the equipment owner.",
            activeNodes: ["conflict-check", "owner-approve"],
            activeEdges: ["ag-2"],
            focusNode: "conflict-check",
            payloadExample: "Conflict guard: start <= existing.end && end >= existing.start (status IN ['approved','active'])",
          },
          {
            id: "ag-step-3",
            title: "Owner approval & rural payment receipt logging",
            subtitle: "Owner → Easypaisa / JazzCash / Bank Slip",
            description:
              "Once the owner approves, payment evidence from Easypaisa, JazzCash, or bank transfer is attached to the booking record.",
            activeNodes: ["owner-approve", "payment-receipt"],
            activeEdges: ["ag-3"],
            focusNode: "payment-receipt",
            payloadExample: "Illustrative invoice: { channel: 'easypaisa', slipUploaded: true, bookingStatus: 'active' }",
          },
          {
            id: "ag-step-4",
            title: "Automated rating aggregation & dispute escalation",
            subtitle: "Completed Rental → Reviews & Admin",
            description:
              "Upon completion, farmer ratings recompute machinery scores via Mongoose hooks; disputes route cleanly to Admin resolution.",
            activeNodes: ["payment-receipt", "review-dispute", "geo-search"],
            activeEdges: ["ag-4", "ag-5"],
            focusNode: "review-dispute",
            payloadExample: "Post-save hook: recomputed avgRating=4.9 across 12 verified rentals",
          },
        ],
      },
      systemArchitecture: {
        title: "Role-Separated 3-Tier Marketplace Architecture",
        subtitle:
          "Strict route and controller separation across Farmer, Owner, Admin, and Shared APIs backed by MongoDB 2dsphere indexes.",
        motif: "map",
        nodes: [
          {
            id: "ag-client",
            label: "Role-Partitioned React UI",
            sublabel: "Farmer / Owner / Admin",
            role: "Frontend Views",
            status: "implemented",
            protocol: "React + Router",
            x: 100,
            y: 135,
            summary:
              "Client workspaces cleanly split by user role under admin/, farmer/, owner/, and shared/ component trees.",
            responsibilities: [
              "Presents map/radius discovery for Farmers and fleet calendars for Owners",
              "Provides Admin dispute moderation and category seed/verification views",
              "Attaches Cloudinary image assets across categories and machinery listings",
            ],
          },
          {
            id: "ag-router",
            label: "Role-Scoped Express API",
            sublabel: "4 Auth Partitions",
            role: "API Gateway",
            status: "implemented",
            protocol: "Express + JWT",
            x: 355,
            y: 135,
            summary:
              "Routes in server/routes/{farmer,owner,admin,shared} isolate booking, equipment, payment, and dispute operations per role.",
            responsibilities: [
              "Guards /api/bookings actions separately for farmer creation vs owner approval",
              "Exposes /api/disputes admin resolution alongside shared notifications",
              "Serves /api/health and /api/categories with standardized error middleware",
            ],
          },
          {
            id: "ag-booking-engine",
            label: "Overlap & State Engine",
            sublabel: "Conflict Guard",
            role: "Business Logic",
            status: "implemented",
            protocol: "Mongoose Queries",
            x: 615,
            y: 135,
            summary:
              "Validates requested booking windows against active schedules and enforces valid transitions across rental states.",
            responsibilities: [
              "Rejects overlapping booking creation with clear HTTP conflict feedback",
              "Transitions bookings: pending -> approve/reject -> active -> complete/cancel",
              "Synchronizes equipment availability state after approval or completion",
            ],
          },
          {
            id: "ag-mongo",
            label: "MongoDB + 2dsphere",
            sublabel: "Geo Indexes + Hooks",
            role: "Data Layer",
            status: "implemented",
            protocol: "MongoDB Atlas",
            x: 875,
            y: 135,
            summary:
              "Stores GeoJSON Point coordinates indexed with 2dsphere for proximity queries, plus Review post-save aggregation hooks.",
            responsibilities: [
              "Executes spatial $near / geoWithin queries without external GIS servers",
              "Triggers automatic rating recalculation via Mongoose middleware",
              "Maintains equipment, payment slip, dispute, and notification documents",
            ],
          },
          {
            id: "ag-cloudinary",
            label: "Cloudinary Media",
            sublabel: "Category & Fleet Photos",
            role: "Asset Storage",
            status: "implemented",
            protocol: "HTTPS CDN",
            x: 375,
            y: 350,
            summary:
              "Stores verified machinery photography and manual payment receipt slips outside ephemeral local container storage.",
            responsibilities: [
              "Serves equipment gallery images across category listings reliably",
              "Preserves payment proof attachments across container restarts on Render",
            ],
          },
          {
            id: "ag-manual-pay",
            label: "Local Payment Tracking",
            sublabel: "Slip Verification",
            role: "Offline-Ready Billing",
            status: "sandbox",
            protocol: "Receipt Workflow",
            x: 645,
            y: 350,
            summary:
              "Tracks Easypaisa, JazzCash, and bank transfer references manually rather than claiming automated bank settlement.",
            responsibilities: [
              "Logs sender reference and receipt image per booking invoice",
              "Allows owner/admin confirmation flags before final payout audit",
            ],
          },
        ],
        edges: [
          { id: "ags-1", from: "ag-client", to: "ag-router", kind: "core", label: "Role-scoped REST" },
          { id: "ags-2", from: "ag-router", to: "ag-booking-engine", kind: "core", label: "Validate schedule" },
          { id: "ags-3", from: "ag-booking-engine", to: "ag-mongo", kind: "result", label: "2dsphere & hooks" },
          { id: "ags-4", from: "ag-router", to: "ag-cloudinary", kind: "core", label: "Fleet/slip media" },
          { id: "ags-5", from: "ag-router", to: "ag-manual-pay", kind: "core", label: "Slip ledger" },
        ],
        steps: [
          {
            id: "ags-step-1",
            title: "Role-partitioned routes protect sensitive actions",
            subtitle: "Frontend Workspaces → Scoped Express Routers",
            description:
              "Bookings and payments mount separate farmer/, owner/, and admin/ routers so role privileges remain isolated by design.",
            activeNodes: ["ag-client", "ag-router"],
            activeEdges: ["ags-1"],
            focusNode: "ag-router",
            payloadExample: "Route mounts: /api/bookings -> [farmer/bookingRoutes, owner/bookingRoutes, shared/bookingRoutes]",
          },
          {
            id: "ags-step-2",
            title: "2dsphere lookup & overlap conflict check",
            subtitle: "Booking Engine → MongoDB 2dsphere",
            description:
              "Geospatial queries locate machinery by farm coordinates while the overlap guard locks out conflicting date reservations.",
            activeNodes: ["ag-router", "ag-booking-engine", "ag-mongo"],
            activeEdges: ["ags-2", "ags-3"],
            focusNode: "ag-mongo",
            payloadExample: "MongoDB index: EquipmentSchema.index({ location: '2dsphere' })",
          },
          {
            id: "ags-step-3",
            title: "Persistent Cloudinary assets & manual rural billing",
            subtitle: "Express → Cloudinary + Slip Verification",
            description:
              "Machinery photos and Easypaisa/JazzCash payment slips upload to Cloudinary so stateful evidence survives ephemeral server restarts.",
            activeNodes: ["ag-router", "ag-cloudinary", "ag-manual-pay"],
            activeEdges: ["ags-4", "ags-5"],
            focusNode: "ag-manual-pay",
            payloadExample: "Supported slips: ['easypaisa', 'jazzcash', 'bank transfer']",
          },
        ],
      },
    },
    engineeringDecisions: [
      {
        id: "ag-dec-1",
        title: "Native MongoDB 2dsphere Indexing Over Dedicated GIS Infrastructure",
        tag: "Geospatial Search",
        challenge:
          "Machinery availability is hyper-local—a tractor 300km away is useless—yet running PostGIS or an external Elasticsearch geo cluster adds deployment cost and complexity.",
        decision:
          "Model listing locations as GeoJSON Points with a native MongoDB 2dsphere index alongside category, price, and availability compound filters.",
        benefit:
          "Single-query radius sorting with zero extra database infrastructure to sync or maintain.",
        tradeOff:
          "Straight-line Haversine distance approximates rural travel; true road-route drive time would require a paid routing API.",
      },
      {
        id: "ag-dec-2",
        title: "Role-Split Route Trees (Farmer / Owner / Admin / Shared)",
        tag: "Access Control",
        challenge:
          "In heavy machinery rentals, booking actions differ sharply by actor—farmers request/cancel, owners approve/start/complete, and admins arbitrate disputes.",
        decision:
          "Mirror the 3-actor domain directly inside server/routes and server/controllers folder boundaries instead of mixing branching logic inside generic CRUD handlers.",
        benefit:
          "Each endpoint carries clear authorization intent, preventing accidental privilege crossover during feature expansion.",
        tradeOff:
          "Shared lookup logic requires disciplined placement inside /shared routers to avoid route shadowing in Express.",
      },
      {
        id: "ag-dec-3",
        title: "Manual Payment Slips Adapted to Local Rural Banking",
        tag: "Pragmatic Product Fit",
        challenge:
          "Strict credit-card gateways lock out local farmers who transact daily via Easypaisa, JazzCash, and direct bank transfers.",
        decision:
          "Implement slip-based invoice logging tied to booking states and admin dispute workflows rather than faking automated card captures.",
        benefit:
          "Matches real-world agricultural transaction behavior while maintaining an auditable paper trail inside the platform.",
        tradeOff:
          "Requires human owner/admin verification rather than instant webhook settlement.",
      },
    ],
  },

  "voiceforge-studio": {
    summary: {
      eyebrow: "AI Audio Production Pipeline",
      problem:
        "Narrating long scripts creates inconsistent pacing, hit-or-miss pronunciation, and tedious manual splicing across dozens of exported audio takes.",
      interaction:
        "Creators paste a script, auto-split it cleanly into bounded narration chunks, synthesize voices per segment, selectively regenerate bad takes, and export stitched audio.",
      technicalHighlight:
        "Shared boundary-aware chunking engine, Fish Audio & open-source TTS providers, bounded retry synthesis, and server-side FFmpeg/Archiver stitching.",
    },
    views: {
      howItWorks: {
        title: "Long-Form Voice Production Workflow",
        subtitle:
          "Transforming an unstructured script into balanced speech chunks, selectively regenerating imperfect lines, and exporting studio audio.",
        motif: "waveform",
        nodes: [
          {
            id: "vf-script",
            label: "1. Script Input",
            sublabel: "Paste or Load Text",
            role: "Creator Input",
            status: "implemented",
            protocol: "ScriptAnalyzer UI",
            x: 110,
            y: 190,
            summary:
              "Creators drop long YouTube scripts, chapters, or audiobook narration directly into the workspace.",
            responsibilities: [
              "Analyzes length, character volume, and estimated chunk count upfront",
              "Lets users adjust chunk sizing parameters cleanly before synthesis",
              "Supports multi-studio modes (Main Studio, Clone, Open-Source, Captions)",
            ],
          },
          {
            id: "vf-segment",
            label: "2. Smart Segmentation",
            sublabel: "Sentence Boundaries",
            role: "Shared Chunk Engine",
            status: "implemented",
            protocol: "shared/chunking.ts",
            x: 345,
            y: 190,
            summary:
              "Splits scripts along sentence and paragraph breaks so voices never get cut off mid-word across chunk boundaries.",
            responsibilities: [
              "Preserves natural punctuation pauses for realistic speech cadence",
              "Keeps every block inside provider character limits",
              "Tracks each chunk independently with unique ID and status",
            ],
          },
          {
            id: "vf-synth",
            label: "3. Voice Generation",
            sublabel: "Commercial or Open TTS",
            role: "AI Synthesis",
            status: "implemented",
            protocol: "Fish / Kokoro / Edge",
            x: 590,
            y: 190,
            summary:
              "Each segment converts into spoken audio using commercial Fish Audio voices or local open-source Kokoro / Edge TTS options.",
            responsibilities: [
              "Generates per-chunk audio clips cleanly with progress feedback",
              "Isolates failures so one hiccup does not discard 30 finished clips",
              "Supports optional cloned voice references and subtitle timing",
            ],
          },
          {
            id: "vf-edit",
            label: "4. Selective Regenerate",
            sublabel: "ChunkList Audit",
            role: "Precision Editing",
            status: "implemented",
            protocol: "Chunk Inspector",
            x: 590,
            y: 365,
            summary:
              "If segment #14 mispronounces a brand name, the creator edits that single line and regenerates only clip #14.",
            responsibilities: [
              "Plays back each individual chunk inline with waveform preview",
              "Avoids re-paying or re-generating the entire 20-minute script",
              "Keeps edited text and audio version synchronized",
            ],
          },
          {
            id: "vf-export",
            label: "5. Merge & Export",
            sublabel: "Single Track or ZIP",
            role: "Final Master",
            status: "implemented",
            protocol: "ExportModal UI",
            x: 845,
            y: 190,
            summary:
              "Approved audio blocks stitch seamlessly into one continuous master audio file or a numbered ZIP package for editing timelines.",
            responsibilities: [
              "Inserts uniform inter-chunk pause timing when merging tracks",
              "Exports combined MP3/WAV or bundled ZIP archives",
              "Supports companion caption/ASR transcript extraction where enabled",
            ],
          },
        ],
        edges: [
          { id: "vfw-1", from: "vf-script", to: "vf-segment", kind: "core", label: "Parse text" },
          { id: "vfw-2", from: "vf-segment", to: "vf-synth", kind: "ai", label: "Queue segments" },
          { id: "vfw-3", from: "vf-synth", to: "vf-edit", kind: "ai", label: "Inspect / retry", optional: true },
          { id: "vfw-4", from: "vf-edit", to: "vf-synth", kind: "ai", label: "Regenerate 1 clip", optional: true },
          { id: "vfw-5", from: "vf-synth", to: "vf-export", kind: "result", label: "Verified clips" },
        ],
        steps: [
          {
            id: "vfw-step-1",
            title: "Long script analyzed & split along sentence bounds",
            subtitle: "Script Input → Shared Chunking",
            description:
              "A 3,000-word script is split cleanly at punctuation boundaries into independent narration segments.",
            activeNodes: ["vf-script", "vf-segment"],
            activeEdges: ["vfw-1"],
            focusNode: "vf-segment",
            payloadExample: "Illustrative segmentation: { chars: 14200, chunks: 19, breakPolicy: 'sentence-boundary' }",
          },
          {
            id: "vfw-step-2",
            title: "Per-segment AI voice synthesis",
            subtitle: "Segmented Blocks → Voice Engine",
            description:
              "Selected provider synthesizes each chunk individually—unlocking parallel clarity and isolated failure recovery.",
            activeNodes: ["vf-segment", "vf-synth"],
            activeEdges: ["vfw-2"],
            focusNode: "vf-synth",
            payloadExample: "Illustrative clip: { chunkIndex: 4, provider: 'fish-audio', durationSec: 18.4 }",
          },
          {
            id: "vfw-step-3",
            title: "Spot-fix single imperfect line without redoing all",
            subtitle: "Audio Audit ↔ Single-Clip Regeneration",
            description:
              "Auditing inline inside ChunkList lets creators tweak wording on one line and re-render just that single clip.",
            activeNodes: ["vf-synth", "vf-edit"],
            activeEdges: ["vfw-3", "vfw-4"],
            focusNode: "vf-edit",
            payloadExample: "Illustrative retry: { chunkId: 14, updatedText: 'Net-Share -> NetShare', reRendered: true }",
          },
          {
            id: "vfw-step-4",
            title: "FFmpeg merges segments into final deliverable",
            subtitle: "Verified Clips → Master Audio / ZIP",
            description:
              "Export stitches approved chunks cleanly into one gap-controlled narration track or bundles them into a ZIP archive.",
            activeNodes: ["vf-synth", "vf-export"],
            activeEdges: ["vfw-5"],
            focusNode: "vf-export",
            payloadExample: "Output deliverable: { format: 'mp3', totalChunks: 19, mergedDuration: '11m 42s' }",
          },
        ],
      },
      systemArchitecture: {
        title: "TypeScript Studio & Hybrid Synthesis Architecture",
        subtitle:
          "Shared frontend/backend chunk rules orchestrating commercial TTS APIs, Python open-source speech helpers, ASR captions, and FFmpeg assembly.",
        motif: "waveform",
        nodes: [
          {
            id: "vfs-react",
            label: "React + TS Studio",
            sublabel: "4 Specialized Workspaces",
            role: "Client App",
            status: "implemented",
            protocol: "Vite + TypeScript",
            x: 115,
            y: 225,
            summary:
              "Modular studio hosting Main TTS, CloneVoiceStudio, OpenSourceStudio, CaptionsStudio, and MetadataCleanerStudio.",
            responsibilities: [
              "Shares strict chunking types directly with server via /shared/chunking.ts",
              "Drives per-chunk playback, retry triggers, and ExportModal selection",
              "Streams preview blobs cleanly without reloading page state",
            ],
          },
          {
            id: "vfs-express",
            label: "Express TS Server",
            sublabel: "6 Modular Routers",
            role: "Orchestration API",
            status: "implemented",
            protocol: "REST + Streams",
            x: 355,
            y: 225,
            summary:
              "Routes requests across ttsRoutes, openSourceTtsRoutes, audioRoutes, captionRoutes, asrRoutes, translationRoutes, and videoEditorRoutes.",
            responsibilities: [
              "Separates commercial API calls from local open-source speech pipelines",
              "Applies Multer/temp workspace cleanup and validation per job",
              "Coordinates retry logic and audio concatenation requests",
            ],
          },
          {
            id: "vfs-fish",
            label: "Fish Audio Service",
            sublabel: "Commercial TTS & Clone",
            role: "Cloud Voice API",
            status: "implemented",
            protocol: "HTTPS API",
            x: 615,
            y: 115,
            summary:
              "Dedicated fishAudioService.ts handling commercial synthesis requests, voice reference selection, and retry handling.",
            responsibilities: [
              "Authenticates API credentials cleanly on server (never exposed to browser)",
              "Handles transient API rate limits or retries cleanly per chunk",
            ],
          },
          {
            id: "vfs-python",
            label: "Python Speech Helpers",
            sublabel: "Kokoro / Edge / Whisper",
            role: "Local / Optional Runtimes",
            status: "optional",
            protocol: "Subprocess Bridge",
            x: 615,
            y: 335,
            summary:
              "Invokes synthesize_kokoro.py, batch_edge_tts.py, and transcribe_audio.py for open-source TTS and faster-whisper ASR.",
            responsibilities: [
              "Enables cost-free open-source TTS workflows where Python runtimes exist",
              "Powers audio transcription and caption alignment pipelines",
            ],
          },
          {
            id: "vfs-ffmpeg",
            label: "FFmpeg + Archiver",
            sublabel: "audioMergeService.ts",
            role: "Media Assembly",
            status: "implemented",
            protocol: "CLI / Temp Disk",
            x: 865,
            y: 225,
            summary:
              "Combines generated segment files into seamless master exports or structured ZIP packages with clean pause insertion.",
            responsibilities: [
              "Concatenates audio clips with normalized sample rates",
              "Bundles individual stems plus scripts into downloadable ZIP files",
            ],
          },
        ],
        edges: [
          { id: "vf-s1", from: "vfs-react", to: "vfs-express", kind: "core", label: "Chunked API calls" },
          { id: "vf-s2", from: "vfs-express", to: "vfs-fish", kind: "ai", label: "Commercial TTS" },
          { id: "vf-s3", from: "vfs-express", to: "vfs-python", kind: "ai", label: "Kokoro / Whisper", optional: true },
          { id: "vf-s4", from: "vfs-fish", to: "vfs-ffmpeg", kind: "result", label: "Voice clips" },
          { id: "vf-s5", from: "vfs-python", to: "vfs-ffmpeg", kind: "result", label: "Local stems", optional: true },
        ],
        steps: [
          {
            id: "vfs-step-1",
            title: "Shared TypeScript chunking syncs browser and backend",
            subtitle: "React Studio → Express TS API",
            description:
              "Client preview chunks and server synthesis chunks read the exact same /shared/chunking.ts segmentation rules.",
            activeNodes: ["vfs-react", "vfs-express"],
            activeEdges: ["vf-s1"],
            focusNode: "vfs-react",
            payloadExample: "Shared contract: @voiceforge/shared/chunking -> zero boundary mismatch",
          },
          {
            id: "vfs-step-2",
            title: "Hybrid routing between Fish Audio and Python TTS",
            subtitle: "Express Router → Cloud / Local Synthesis",
            description:
              "Studio mode selects commercial Fish Audio APIs or optional Python subprocess engines (Kokoro, Edge TTS, Faster-Whisper).",
            activeNodes: ["vfs-express", "vfs-fish", "vfs-python"],
            activeEdges: ["vf-s2", "vf-s3"],
            focusNode: "vfs-express",
            payloadExample: "Providers: fishAudioService.ts | synthesize_kokoro.py | batch_edge_tts.py",
          },
          {
            id: "vfs-step-3",
            title: "Server-side FFmpeg concatenation & ZIP bundling",
            subtitle: "Audio Stems → audioMergeService.ts",
            description:
              "Rather than straining browser memory, Express merges verified clips via FFmpeg and streams the master file or ZIP.",
            activeNodes: ["vfs-fish", "vfs-python", "vfs-ffmpeg"],
            activeEdges: ["vf-s4", "vf-s5"],
            focusNode: "vfs-ffmpeg",
            payloadExample: "Export modes: merged single track (FFmpeg concat) OR stems ZIP archive",
          },
        ],
      },
    },
    engineeringDecisions: [
      {
        id: "vf-dec-1",
        title: "Granular Sentence-Boundary Chunking Over Monolithic TTS Requests",
        tag: "Reliability & Cost Control",
        challenge:
          "Sending an entire 3,000-word script in one synthesis request hits API token caps, breaks on transient network drops, and forces full re-runs over single typos.",
        decision:
          "Share a deterministic sentence-boundary chunker between client UI and Express server so each block synthesizes, caches, and regenerates independently.",
        benefit:
          "Creators fix individual mispronunciations in seconds without discarding finished paragraphs or wasting credits.",
        tradeOff:
          "Cross-sentence emotional prosody can vary slightly between independent chunks compared to full-paragraph inference.",
      },
      {
        id: "vf-dec-2",
        title: "Server-Side FFmpeg Assembly Over Browser WebAudio Concatenation",
        tag: "Media Engineering",
        challenge:
          "Decoding and re-encoding 30+ uncompressed audio buffers inside browser tabs causes memory spikes and inconsistent MP3/WAV exports on mobile.",
        decision:
          "Offload merging, sample-rate normalization, and ZIP bundling to Express using audioMergeService (FFmpeg + Archiver).",
        benefit:
          "Consistent broadcast-ready exports with predictable pause spacing across desktop and low-memory browsers.",
        tradeOff:
          "Requires server disk scratch space and deterministic cleanup routines for temporary audio chunks.",
      },
      {
        id: "vf-dec-3",
        title: "Dual-Track Provider Design (Commercial API + Open-Source Python)",
        tag: "Architecture Flexibility",
        challenge:
          "Creators alternate between ultra-realistic commercial voice cloning and zero-marginal-cost batch runs for drafts and captions.",
        decision:
          "Isolate Fish Audio behind one service router and open-source Python runners (Kokoro, Edge TTS, Faster-Whisper) behind a separate studio track.",
        benefit:
          "Users can draft or caption via open-source engines and reserve paid API calls for final voice masters.",
        tradeOff:
          "Deploying open-source Python workers requires a runtime host capable of spawning Python processes alongside Node.",
      },
    ],
  },

  "vidforge-media-app": {
    summary: {
      eyebrow: "Online Media Processing",
      problem:
        "Downloading online clips in clean MP4/MP3 formats—or splitting long recordings into uniform social-ready segments—usually pushes users onto ad-heavy sites or manual desktop CLI tools.",
      interaction:
        "Users paste a supported YouTube, Facebook, or TikTok link, inspect live stream formats, pick quality or chunk duration, watch real job progress, and download the output.",
      technicalHighlight:
        "Provider-strategy extraction across 3 platforms, yt-dlp fallback retry handling, async job progress store, and FFmpeg segmentation into ZIP bundles.",
    },
    views: {
      howItWorks: {
        title: "Media Extraction & Packaging Journey",
        subtitle:
          "How a pasted URL moves from metadata preview and quality selection to background extraction, splitting, and clean export.",
        motif: "pipeline",
        nodes: [
          {
            id: "vm-url",
            label: "1. Paste Media URL",
            sublabel: "YT / FB / TikTok",
            role: "Source Validation",
            status: "implemented",
            protocol: "Validator + Provider",
            x: 110,
            y: 190,
            summary:
              "The workspace validates link syntax and matches it to a dedicated YouTube, Facebook, or TikTok provider adapter.",
            responsibilities: [
              "Detects single video vs YouTube playlist/channel collection links",
              "Rejects unsupported or malformed URLs immediately before spawning tools",
              "Preserves safe sanitized filenames across international titles",
            ],
          },
          {
            id: "vm-inspect",
            label: "2. Inspect Metadata",
            sublabel: "Title, Thumb & Streams",
            role: "Pre-Download Check",
            status: "implemented",
            protocol: "/info Route",
            x: 345,
            y: 190,
            summary:
              "Retrieves verified video title, thumbnail, duration, and actually available resolution tiers without downloading media prematurely.",
            responsibilities: [
              "Shows true available qualities (up to 4K where streams exist) or audio-only options",
              "Lists selectable individual items when a playlist URL is pasted",
              "Avoids guessing formats that fail mid-download",
            ],
          },
          {
            id: "vm-configure",
            label: "3. Configure Output",
            sublabel: "MP4 / MP3 / Chunks",
            role: "User Options",
            status: "implemented",
            protocol: "Job Parameters",
            x: 590,
            y: 190,
            summary:
              "Users pick target container (MP4 or MP3), quality ceiling, and optional fixed-duration splitting (e.g., 120s segments).",
            responsibilities: [
              "Validates output format and target resolution before queueing",
              "Allows opting into automatic FFmpeg segment splitting for long clips",
              "Supports single selection or multi-item collection download",
            ],
          },
          {
            id: "vm-process",
            label: "4. Background Pipeline",
            sublabel: "Live Job Progress",
            role: "Async Execution",
            status: "implemented",
            protocol: "yt-dlp + FFmpeg",
            x: 590,
            y: 365,
            summary:
              "Runs extraction, audio transcoding/merging, and optional chunk splitting in the background while reporting percentage stages to the UI.",
            responsibilities: [
              "Streams live download and post-processing status over job polling",
              "Retries alternate client extraction profiles automatically on 403/bot errors",
              "Packages split chunks or collections cleanly with Archiver",
            ],
          },
          {
            id: "vm-export",
            label: "5. Download Deliverable",
            sublabel: "Single File or ZIP",
            role: "Clean Cleanup",
            status: "implemented",
            protocol: "Stream + Purge",
            x: 845,
            y: 190,
            summary:
              "Serves the finished MP4, MP3, or chunked ZIP archive directly to the browser and cleans up temporary scratch files safely.",
            responsibilities: [
              "Assigns clean sanitized filename headers ({title}.mp4 or -chunks.zip)",
              "Triggers post-download temporary workspace cleanup on completion",
            ],
          },
        ],
        edges: [
          { id: "vmw-1", from: "vm-url", to: "vm-inspect", kind: "core", label: "Match provider" },
          { id: "vmw-2", from: "vm-inspect", to: "vm-configure", kind: "core", label: "Stream options" },
          { id: "vmw-3", from: "vm-configure", to: "vm-process", kind: "core", label: "Start async job" },
          { id: "vmw-4", from: "vm-process", to: "vm-export", kind: "result", label: "Packaged file / ZIP" },
        ],
        steps: [
          {
            id: "vmw-step-1",
            title: "Platform detection & non-destructive inspection",
            subtitle: "Source URL → Metadata Preview",
            description:
              "Pasting a URL identifies YouTube, Facebook, or TikTok and fetches stream availability and thumbnails before touching disk.",
            activeNodes: ["vm-url", "vm-inspect"],
            activeEdges: ["vmw-1"],
            focusNode: "vm-inspect",
            payloadExample: "Illustrative preview: { provider: 'YouTube', formats: ['1080p', '720p', 'mp3'], durationSec: 485 }",
          },
          {
            id: "vmw-step-2",
            title: "Format, quality, and optional clip-splitting config",
            subtitle: "Metadata → Job Start",
            description:
              "User locks in MP4/MP3 output and optionally toggles timed FFmpeg chunking (e.g., 2-minute clips) before launching the job.",
            activeNodes: ["vm-inspect", "vm-configure", "vm-process"],
            activeEdges: ["vmw-2", "vmw-3"],
            focusNode: "vm-configure",
            payloadExample: "Illustrative job start: POST /download/start { format: 'mp4', quality: '1080', chunk_enabled: true }",
          },
          {
            id: "vmw-step-3",
            title: "Async extraction, retry resilience & ZIP delivery",
            subtitle: "yt-dlp + FFmpeg → Final Download",
            description:
              "Background worker completes media pull, runs FFmpeg chunking if chosen, bundles output into a ZIP when multi-file, and cleans temp storage.",
            activeNodes: ["vm-process", "vm-export"],
            activeEdges: ["vmw-4"],
            focusNode: "vm-export",
            payloadExample: "Output stream: Content-Disposition attachment filename='Keynote-Talk-chunks.zip'",
          },
        ],
      },
      systemArchitecture: {
        title: "Provider-Strategy Media Processing Pipeline",
        subtitle:
          "Modular Node.js backend pairing platform-specific provider adapters, bounded job memory state, yt-dlp resilience, and FFmpeg/ZIP tooling.",
        motif: "pipeline",
        nodes: [
          {
            id: "vid-ui",
            label: "Web Workspace UI",
            sublabel: "Vanilla JS + CSS",
            role: "Frontend App",
            status: "implemented",
            protocol: "REST + Job Poll",
            x: 110,
            y: 165,
            summary:
              "Clean responsive interface handling URL inspection, playlist checklist picking, live progress bars, and error feedback.",
            responsibilities: [
              "Polls job progress endpoints cleanly without locking UI interaction",
              "Translates server error codes into human-actionable recovery hints",
            ],
          },
          {
            id: "vid-routes",
            label: "Express Router Layer",
            sublabel: "health / info / download",
            role: "Validation & API",
            status: "implemented",
            protocol: "Express 5 / REST",
            x: 345,
            y: 165,
            summary:
              "Separates tool readiness checks (/health), metadata resolution (/info), and job execution/streaming (/download).",
            responsibilities: [
              "Validates URLs, format enums, quality bounds, and playlist indexes",
              "Maps raw tool stderr (403, missing ffmpeg, geo-block) to friendly messages",
            ],
          },
          {
            id: "vid-providers",
            label: "Provider Adapters",
            sublabel: "YT / FB / TikTok",
            role: "Strategy Pattern",
            status: "implemented",
            protocol: "BaseProvider",
            x: 590,
            y: 95,
            summary:
              "YouTubeProvider, FacebookProvider, and TikTokProvider extend BaseProvider to customize extraction flags and collection rules per site.",
            responsibilities: [
              "Restricts playlist/channel batch mode strictly to supported YouTube URLs",
              "Supplies platform-specific yt-dlp flags and fallback client profiles",
            ],
          },
          {
            id: "vid-jobs",
            label: "In-Memory Job Store",
            sublabel: "utils/jobs.js",
            role: "State & Cleanup",
            status: "implemented",
            protocol: "Map + fs Purge",
            x: 590,
            y: 265,
            summary:
              "Tracks active download percentages, current stage text, finished file pointers, and scheduled temporary file cleanup.",
            responsibilities: [
              "Prevents stale files from filling container storage on canceled or completed jobs",
              "Delivers instant JSON progress snapshots during async processing",
            ],
          },
          {
            id: "vid-workers",
            label: "yt-dlp + FFmpeg + ZIP",
            sublabel: "Child Process Pipeline",
            role: "Media Binaries",
            status: "implemented",
            protocol: "Subprocess",
            x: 845,
            y: 185,
            summary:
              "Native CLI orchestration services (ytDlpService, ffmpegService, zipService) performing stream extraction, chunking, and ZIP packaging.",
            responsibilities: [
              "Ignores incomplete .part/.ytdl artifacts when collecting final assets",
              "Splits continuous MP4s by fixed duration via ffmpegService",
              "Packages collections or chunked clips into single-download ZIPs",
            ],
          },
        ],
        edges: [
          { id: "vms-1", from: "vid-ui", to: "vid-routes", kind: "core", label: "Inspect / Start" },
          { id: "vms-2", from: "vid-routes", to: "vid-providers", kind: "core", label: "Resolve adapter" },
          { id: "vms-3", from: "vid-routes", to: "vid-jobs", kind: "core", label: "Track job state" },
          { id: "vms-4", from: "vid-providers", to: "vid-workers", kind: "core", label: "Platform args" },
          { id: "vms-5", from: "vid-workers", to: "vid-jobs", kind: "result", label: "Ready artifact" },
        ],
        steps: [
          {
            id: "vms-step-1",
            title: "Provider matching & pre-flight runtime validation",
            subtitle: "Web UI → Express → BaseProvider",
            description:
              "Every request resolves through getProvider(url) and validators before allocating any job slot or spawning child processes.",
            activeNodes: ["vid-ui", "vid-routes", "vid-providers"],
            activeEdges: ["vms-1", "vms-2"],
            focusNode: "vid-providers",
            payloadExample: "Adapters: YouTubeProvider | FacebookProvider | TikTokProvider (extends BaseProvider)",
          },
          {
            id: "vms-step-2",
            title: "Async yt-dlp execution with client-retry fallbacks",
            subtitle: "Express → yt-dlp / FFmpeg",
            description:
              "ytDlpService monitors stdout/stderr to parse live progress into jobs Map and retries alternate client profiles on HTTP 403.",
            activeNodes: ["vid-routes", "vid-jobs", "vid-workers"],
            activeEdges: ["vms-3", "vms-4"],
            focusNode: "vid-workers",
            payloadExample: "Fallback handling: friendly error mapper catches 403, missing ffmpeg, and unavailable videos",
          },
          {
            id: "vms-step-3",
            title: "FFmpeg segmentation, ZIP archive & disk purge",
            subtitle: "FFmpeg + Archiver → Cleanup",
            description:
              "Chunked or multi-item runs exclude incomplete .part files, compress completed outputs via zipService, and mark files ready for pickup.",
            activeNodes: ["vid-workers", "vid-jobs"],
            activeEdges: ["vms-5"],
            focusNode: "vid-jobs",
            payloadExample: "Job states: queued -> downloading -> splitting -> finished -> cleanupJobFiles()",
          },
        ],
      },
    },
    engineeringDecisions: [
      {
        id: "vm-dec-1",
        title: "Provider Strategy Pattern (BaseProvider) Across 3 Platforms",
        tag: "Extensible Extraction",
        challenge:
          "YouTube playlists, Facebook reels, and TikTok clips have incompatible URL quirks, metadata fields, and extraction constraints.",
        decision:
          "Encapsulate platform detection, capability rules (like playlist support), and extraction flags inside isolated provider classes implementing BaseProvider.",
        benefit:
          "Adding or updating rules for one video platform cannot destabilize download behavior on the others.",
        tradeOff:
          "Upstream platform markup changes still require periodic updates to underlying yt-dlp binaries.",
      },
      {
        id: "vm-dec-2",
        title: "Non-Blocking Async Job Store Instead of Synchronous HTTP Streams",
        tag: "UX & Timeout Safety",
        challenge:
          "Downloading 1080p streams plus FFmpeg segmentation takes longer than standard HTTP request timeouts, causing dropped connections if kept synchronous.",
        decision:
          "Return a job ID immediately from /download/start, track progress inside utils/jobs.js, and stream the packaged output only when status reaches finished.",
        benefit:
          "Supports multi-minute processing, live percentage progress, and deterministic temporary file cleanup via cleanupJobFiles().",
        tradeOff:
          "In-memory Map storage resets active job tracking if the single Node instance restarts.",
      },
      {
        id: "vm-dec-3",
        title: "Diagnostic Error Translation Over Raw CLI Stderr",
        tag: "Product Clarity",
        challenge:
          "Raw yt-dlp and ffmpeg stderr traces confuse non-technical users with Python tracebacks when a video is private or geo-blocked.",
        decision:
          "Filter process errors through getFriendlyError() in downloadRoutes.js to translate missing binaries, 403 blocks, and unavailable links into plain guidance.",
        benefit:
          "Users immediately understand whether to pick another resolution, retry a network, or skip a restricted link.",
        tradeOff:
          "Only known failure signatures map to custom copy; edge-case CLI errors still fall back gracefully.",
      },
    ],
  },

  "city-bus-route-app": {
    summary: {
      eyebrow: "Real-Time Fleet Sync Mobile App",
      problem:
        "Small transit operators rely on verbal dispatch and paper logs, leaving coordinators blind to which buses and drivers are actively serving routes.",
      interaction:
        "Operators log bus numbers, drivers, and route areas inside Flutter; a live dashboard subscribes to Firebase updates to toggle Active/Inactive states and prune stale entries.",
      technicalHighlight:
        "Serverless Flutter + Firebase Realtime Database stream synchronization with instant onValue reactive updates and state-grouped cleanup.",
    },
    views: {
      howItWorks: {
        title: "Dispatcher Route Logging & Live Monitoring",
        subtitle:
          "How dispatchers record active buses in seconds and keep live route status synchronized across mobile screens.",
        motif: "sync",
        nodes: [
          {
            id: "bus-entry",
            label: "1. Enter Route & Driver",
            sublabel: "Mobile Form",
            role: "Dispatcher Input",
            status: "implemented",
            protocol: "Flutter UI",
            x: 135,
            y: 230,
            summary:
              "Dispatcher enters the Bus Number, Driver Name, Assigned Route Area, and sets initial status (Active or Inactive).",
            responsibilities: [
              "Validates required fields before pushing route data",
              "Assigns clean creation timestamp for dispatch ordering",
            ],
          },
          {
            id: "bus-sync",
            label: "2. Live Cloud Sync",
            sublabel: "Instant Broadcast",
            role: "Shared State",
            status: "implemented",
            protocol: "Firebase RTDB",
            x: 385,
            y: 230,
            summary:
              "New routes and status updates persist under the bus_routes cloud node and push instantly to every open monitoring screen.",
            responsibilities: [
              "Eliminates manual page refreshes or pull-to-reload friction",
              "Synchronizes state cleanly across multiple operator phones",
            ],
          },
          {
            id: "bus-toggle",
            label: "3. Monitor & Toggle State",
            sublabel: "Active vs Inactive",
            role: "Fleet Control",
            status: "implemented",
            protocol: "Single-Tap Update",
            x: 640,
            y: 230,
            summary:
              "Dispatchers view color-coded Active and Inactive buses in real time and flip operational status with a single tap.",
            responsibilities: [
              "Separates active road units from parked or out-of-service buses",
              "Reflects driver and route assignments clearly on mobile cards",
            ],
          },
          {
            id: "bus-cleanup",
            label: "4. Clear Inactive Logs",
            sublabel: "Batch Cleanup",
            role: "Shift Hygiene",
            status: "implemented",
            protocol: "Targeted Delete",
            x: 865,
            y: 230,
            summary:
              "At shift changes, dispatchers remove individual completed records or clear all Inactive buses together without touching active routes.",
            responsibilities: [
              "Keeps daily monitoring board uncluttered for incoming shifts",
              "Protects Active route entries during bulk Inactive cleanup",
            ],
          },
        ],
        edges: [
          { id: "cb-1", from: "bus-entry", to: "bus-sync", kind: "core", label: "Push route" },
          { id: "cb-2", from: "bus-sync", to: "bus-toggle", kind: "result", label: "Live stream" },
          { id: "cb-3", from: "bus-toggle", to: "bus-cleanup", kind: "core", label: "Shift clear" },
        ],
        steps: [
          {
            id: "cb-step-1",
            title: "Dispatcher creates an active route record",
            subtitle: "BusRouteEntryScreen → Firebase RTDB",
            description:
              "Operator submits bus number, driver, and route area; Firebase generates a unique key and saves the record immediately.",
            activeNodes: ["bus-entry", "bus-sync"],
            activeEdges: ["cb-1"],
            focusNode: "bus-entry",
            payloadExample: "Illustrative record: { busNumber: 'ISB-402', driverName: 'Kamran', routeArea: 'Saddar-Faizabad', currentStatus: 'Active' }",
          },
          {
            id: "cb-step-2",
            title: "Reactive StreamBuilder updates fleet cards instantly",
            subtitle: "Firebase RTDB → RouteMonitoringScreen",
            description:
              "Every subscribed monitoring device receives the snapshot via StreamBuilder and lets operators toggle Active/Inactive state live.",
            activeNodes: ["bus-sync", "bus-toggle"],
            activeEdges: ["cb-2"],
            focusNode: "bus-toggle",
            payloadExample: "Realtime toggle: busRef.child(id).update({ currentStatus: 'Inactive' })",
          },
          {
            id: "cb-step-3",
            title: "Selective cleanup clears inactive buses post-shift",
            subtitle: "Monitoring Board → Batch Inactive Removal",
            description:
              "Operators can delete a single route or batch-remove all records marked Inactive while keeping Active buses untouched.",
            activeNodes: ["bus-toggle", "bus-cleanup"],
            activeEdges: ["cb-3"],
            focusNode: "bus-cleanup",
            payloadExample: "Shift purge: removes only keys where currentStatus === 'Inactive'",
          },
        ],
      },
      systemArchitecture: {
        title: "Serverless Flutter + Firebase Realtime Architecture",
        subtitle:
          "Direct reactive synchronization between Flutter UI screens and Firebase Realtime Database without maintaining a middle REST server.",
        motif: "sync",
        nodes: [
          {
            id: "cb-entry-screen",
            label: "BusRouteEntryScreen",
            sublabel: "Stateful Form Widget",
            role: "Write Surface",
            status: "implemented",
            protocol: "Dart / Material",
            x: 150,
            y: 140,
            summary:
              "Validated Flutter screen writing structured route objects directly to Firebase Realtime Database under bus_routes.",
            responsibilities: [
              "Validates non-empty busNumber, driverName, and routeArea",
              "Uses DatabaseReference.push() with DateTime timestamp",
            ],
          },
          {
            id: "cb-monitor-screen",
            label: "RouteMonitoringScreen",
            sublabel: "StreamBuilder UI",
            role: "Reactive Read Surface",
            status: "implemented",
            protocol: "onValue Stream",
            x: 150,
            y: 340,
            summary:
              "Subscribes directly to busRef.onValue events so add, toggle, and delete operations redraw smoothly across clients.",
            responsibilities: [
              "Parses Map<dynamic, dynamic> snapshot values safely on update",
              "Dispatches targeted .update() status toggles and .remove() deletions",
            ],
          },
          {
            id: "cb-firebase",
            label: "Firebase Realtime DB",
            sublabel: "bus_routes Root Node",
            role: "Managed Sync Store",
            status: "implemented",
            protocol: "WebSocket SDK",
            x: 560,
            y: 240,
            summary:
              "Handles low-latency WebSocket push synchronization, automatic client reconnects, and shared state persistence.",
            responsibilities: [
              "Broadcasts delta updates in sub-second latency across connected devices",
              "Eliminates backend API hosting, cron polling, and DB connection pools",
            ],
          },
          {
            id: "cb-future-gps",
            label: "GPS Telemetry Extension",
            sublabel: "Not Implemented Yet",
            role: "Planned Boundary",
            status: "gated",
            protocol: "Manual Status Today",
            x: 850,
            y: 240,
            summary:
              "Honest scope note: current routes synchronize manual dispatcher states rather than continuous background GPS bus tracking.",
            responsibilities: [
              "Keeps battery usage minimal on operator phones",
              "Schema accommodates future lat/lng coordinates without breaking existing nodes",
            ],
          },
        ],
        edges: [
          { id: "cbs-1", from: "cb-entry-screen", to: "cb-firebase", kind: "core", label: "push() write" },
          { id: "cbs-2", from: "cb-firebase", to: "cb-monitor-screen", kind: "result", label: "onValue stream" },
          { id: "cbs-3", from: "cb-monitor-screen", to: "cb-firebase", kind: "core", label: "update() / remove()" },
          { id: "cbs-4", from: "cb-firebase", to: "cb-future-gps", kind: "core", label: "Future hook", optional: true },
        ],
        steps: [
          {
            id: "cbs-step-1",
            title: "Client writes push straight into Firebase RTDB",
            subtitle: "BusRouteEntryScreen → bus_routes",
            description:
              "Form submission generates a push key inside Firebase RTDB with zero custom Node/REST middleware in the middle.",
            activeNodes: ["cb-entry-screen", "cb-firebase"],
            activeEdges: ["cbs-1"],
            focusNode: "cb-entry-screen",
            payloadExample: "DB ref: FirebaseDatabase.instance.ref('bus_routes').push().set({...})",
          },
          {
            id: "cbs-step-2",
            title: "Event-driven StreamBuilder keeps monitors live",
            subtitle: "Firebase RTDB ↔ RouteMonitoringScreen",
            description:
              "Subscribing to busRef.onValue updates all active dispatcher phones instantly on status toggles or cleanup deletes.",
            activeNodes: ["cb-firebase", "cb-monitor-screen"],
            activeEdges: ["cbs-2", "cbs-3"],
            focusNode: "cb-monitor-screen",
            payloadExample: "Stream: StreamBuilder<DatabaseEvent>(stream: busRef.onValue, ...)",
          },
          {
            id: "cbs-step-3",
            title: "Explicit scope clarity: manual dispatch vs live GPS",
            subtitle: "Current Implementation vs Future GPS Hook",
            description:
              "The app intentionally solves lightweight operational route logging first while leaving clean extension points for live coordinates.",
            activeNodes: ["cb-firebase", "cb-future-gps"],
            activeEdges: ["cbs-4"],
            focusNode: "cb-future-gps",
            payloadExample: "Verified scope: Manual status dispatch works live; GPS hardware tracking not added",
          },
        ],
      },
    },
    engineeringDecisions: [
      {
        id: "cb-dec-1",
        title: "Serverless Firebase RTDB Over Maintaining a Custom Polling API",
        tag: "Simplicity & Cost",
        challenge:
          "Small transit teams need instant status visibility across multiple phones without paying for or administering always-on backend servers.",
        decision:
          "Connect Flutter directly to Firebase Realtime Database using native WebSocket StreamBuilder bindings on the bus_routes node.",
        benefit:
          "Zero backend DevOps overhead and sub-second reactive status sync across dispatcher handsets.",
        tradeOff:
          "Strict server-side validation requires Firebase Security Rules rather than Node.js middleware.",
      },
      {
        id: "cb-dec-2",
        title: "Status-Filtered Batch Purge Preserving Active Operations",
        tag: "Operational Safety",
        challenge:
          "Clearing finished routes manually one-by-one is tedious after busy shifts, while a naive Clear All wipes currently running buses.",
        decision:
          "Implement targeted deletion scanning snapshots exclusively for currentStatus === 'Inactive' entries while safeguarding Active routes.",
        benefit:
          "Reduces operator fatigue during shift turnover with zero risk of erasing live dispatch state.",
        tradeOff:
          "Deleted records are removed immediately without an intermediate archive table.",
      },
      {
        id: "cb-dec-3",
        title: "Single-Tap Status Toggle Instead of Edit-Form Navigation",
        tag: "Field Ergonomics",
        challenge:
          "Transit coordinators work on the move and cannot navigate nested edit forms just to mark a bus parked or active.",
        decision:
          "Bind an inline toggle button per card that dispatches an atomic .update({ currentStatus }) mutation in place.",
        benefit:
          "Makes fleet board updates effortless on small smartphone touchscreens.",
        tradeOff:
          "Editing typos in bus numbers or driver names requires removing and re-entering the record cleanly.",
      },
    ],
  },

  "emergency-rescue-locator": {
    summary: {
      eyebrow: "Incident Response & Map Navigation",
      problem:
        "Emergency responders and coordinators need rapid, color-coded access to incident types and exact map pin coordinates without digging through crowded menus.",
      interaction:
        "Users browse a severity-coded list of curated incident alerts (Fire, Road Accident, Medical, Rescue), tap an entry, and inspect the interactive Google Maps pin.",
      technicalHighlight:
        "Strongly typed EmergencyLocation model passing curated incident coordinates directly into flutter-native Google Maps SDK InfoWindows.",
    },
    views: {
      howItWorks: {
        title: "Incident Discovery & Map Pin Flow",
        subtitle:
          "From instant visual triage across emergency categories to focused map coordinates and location markers.",
        motif: "incident",
        nodes: [
          {
            id: "er-triage",
            label: "1. Browse Alerts",
            sublabel: "Categorized Severity",
            role: "Rapid Triage",
            status: "static",
            protocol: "LocationListScreen",
            x: 135,
            y: 230,
            summary:
              "Displays curated Rawalpindi/Islamabad emergency points tagged by color and category icon (Fire, Road Accident, Medical, Rescue).",
            responsibilities: [
              "Distinct category icons & badges accelerate visual recognition under stress",
              "Lists descriptive incident summary and exact area name",
            ],
          },
          {
            id: "er-select",
            label: "2. Select Incident",
            sublabel: "Pass Data Payload",
            role: "Navigation Trigger",
            status: "implemented",
            protocol: "Typed Route Push",
            x: 385,
            y: 230,
            summary:
              "Tapping any incident card passes the strongly typed EmergencyLocation object cleanly into the map detail screen.",
            responsibilities: [
              "Prevents broken string lookups or missing parameter crashes",
              "Includes latitude, longitude, title, and emergency category",
            ],
          },
          {
            id: "er-map",
            label: "3. Load Map Focus",
            sublabel: "GoogleMap Zoom 15",
            role: "Spatial Context",
            status: "implemented",
            protocol: "Google Maps SDK",
            x: 640,
            y: 230,
            summary:
              "Centers a native interactive Google Map directly onto the incident LatLng at neighborhood zoom level 15.",
            responsibilities: [
              "Supports native pan, pinch-zoom, and compass controls",
              "Places a dedicated marker pinned to exact latitude/longitude",
            ],
          },
          {
            id: "er-callout",
            label: "4. Inspect Marker Details",
            sublabel: "InfoWindow Summary",
            role: "Responder Context",
            status: "implemented",
            protocol: "Marker + Panel",
            x: 865,
            y: 230,
            summary:
              "Tapping the map marker opens the incident title and summary InfoWindow alongside a compact detail header card.",
            responsibilities: [
              "Keeps critical incident label visible while panning surrounding streets",
              "Allows quick return back to switch to another incident pin",
            ],
          },
        ],
        edges: [
          { id: "erw-1", from: "er-triage", to: "er-select", kind: "core", label: "Tap card" },
          { id: "erw-2", from: "er-select", to: "er-map", kind: "core", label: "LatLng Camera" },
          { id: "erw-3", from: "er-map", to: "er-callout", kind: "result", label: "Pin + InfoWindow" },
        ],
        steps: [
          {
            id: "erw-step-1",
            title: "Color-coded emergency categorization speeds triage",
            subtitle: "Curated Dataset → LocationListScreen",
            description:
              "Fire, Medical, Road Accident, and Rescue cards use immediate iconography so users spot critical incidents quickly.",
            activeNodes: ["er-triage", "er-select"],
            activeEdges: ["erw-1"],
            focusNode: "er-triage",
            payloadExample: "Curated categories: ['Fire', 'Road Accident', 'Medical', 'Rescue'] (4 verified spots)",
          },
          {
            id: "erw-step-2",
            title: "Strongly typed location object drives map camera",
            subtitle: "Navigator Push → MapDetailScreen",
            description:
              "Selecting an alert centers GoogleMap directly at Zoom 15 over the stored LatLng coordinates with zero loading lag.",
            activeNodes: ["er-select", "er-map"],
            activeEdges: ["erw-2"],
            focusNode: "er-map",
            payloadExample: "CameraPosition(target: LatLng(location.lat, location.lng), zoom: 15)",
          },
          {
            id: "erw-step-3",
            title: "Native marker and InfoWindow verify exact site",
            subtitle: "Google Maps SDK → Pin Inspection",
            description:
              "Native Google Maps pin renders above surrounding roads with an InfoWindow summarizing the emergency title and category.",
            activeNodes: ["er-map", "er-callout"],
            activeEdges: ["erw-3"],
            focusNode: "er-callout",
            payloadExample: "Marker(markerId: MarkerId(location.id), infoWindow: InfoWindow(title, snippet))",
          },
        ],
      },
      systemArchitecture: {
        title: "Client-Side Flutter + Google Maps SDK Architecture",
        subtitle:
          "A lightweight self-contained architecture using curated local incident records and native Google Maps rendering (honestly noting no live dispatch backend).",
        motif: "incident",
        nodes: [
          {
            id: "erl-model",
            label: "EmergencyLocation Dataset",
            sublabel: "const List (4 Entries)",
            role: "Local Data Source",
            status: "static",
            protocol: "Dart Models",
            x: 145,
            y: 230,
            summary:
              "Self-contained compile-time dataset of 4 curated Rawalpindi/Islamabad incident records (Fire, Accident, Medical, Rescue).",
            responsibilities: [
              "Works instantaneously with zero backend latency or network failures",
              "Demonstrates typed location modeling ready to swap with an API repository",
            ],
          },
          {
            id: "erl-list",
            label: "LocationListScreen",
            sublabel: "Severity Card List",
            role: "Discovery Screen",
            status: "implemented",
            protocol: "Flutter Stateless",
            x: 395,
            y: 145,
            summary:
              "Maps each EmergencyLocation to an icon-coded Material card with emergency category colors and brief incident copy.",
            responsibilities: [
              "Selects category color & icon deterministically via switch helpers",
              "Navigates via MaterialPageRoute carrying EmergencyLocation argument",
            ],
          },
          {
            id: "erl-map",
            label: "MapDetailScreen",
            sublabel: "google_maps_flutter",
            role: "Map Visualization",
            status: "implemented",
            protocol: "Google Maps SDK",
            x: 665,
            y: 230,
            summary:
              "Hosts the native GoogleMap widget initialized with CameraPosition zoom 15, Marker set, and floating header info card.",
            responsibilities: [
              "Connects Android API key manifest config cleanly to native map tiles",
              "Manages GoogleMapController lifecycle cleanly inside Flutter state",
            ],
          },
          {
            id: "erl-live-scope",
            label: "Live Telemetry Feed",
            sublabel: "External API Not Wired",
            role: "Future Extension",
            status: "gated",
            protocol: "Out of Current Scope",
            x: 395,
            y: 345,
            summary:
              "Clarifies honestly that real-time ambulance GPS, Firebase alerts, or 1122 dispatch APIs are not connected in this mobile build.",
            responsibilities: [
              "App demonstrates clean UI + native Maps SDK integration cleanly",
              "Architecture can drop in a REST/Firestore stream in place of const List",
            ],
          },
        ],
        edges: [
          { id: "ers-1", from: "erl-model", to: "erl-list", kind: "core", label: "Compile-time list" },
          { id: "ers-2", from: "erl-list", to: "erl-map", kind: "core", label: "Typed location prop" },
          { id: "ers-3", from: "erl-live-scope", to: "erl-list", kind: "ai", label: "Optional API swap", optional: true },
        ],
        steps: [
          {
            id: "ers-step-1",
            title: "Curated static model powers instant list rendering",
            subtitle: "EmergencyLocation Dataset → LocationListScreen",
            description:
              "A compile-time constant list supplies verified incident records so the UI loads instantaneously without a backend dependency.",
            activeNodes: ["erl-model", "erl-list"],
            activeEdges: ["ers-1"],
            focusNode: "erl-model",
            payloadExample: "const List<EmergencyLocation> emergencyLocations = [Fire, Road Accident, Medical, Rescue]",
          },
          {
            id: "ers-step-2",
            title: "Typed argument handoff to native Google Maps SDK",
            subtitle: "LocationListScreen → MapDetailScreen",
            description:
              "MaterialPageRoute passes the full EmergencyLocation directly to GoogleMap without brittle query-string parsing.",
            activeNodes: ["erl-list", "erl-map"],
            activeEdges: ["ers-2"],
            focusNode: "erl-map",
            payloadExample: "Navigator.push(..., MapDetailScreen(location: selectedItem))",
          },
          {
            id: "ers-step-3",
            title: "Transparent boundary: local catalog vs live dispatch",
            subtitle: "UI Prototype Ready for Live Stream Swap",
            description:
              "The app explicitly marks its data source as a static demonstration catalog while keeping screen components ready for a live API.",
            activeNodes: ["erl-live-scope", "erl-list"],
            activeEdges: ["ers-3"],
            focusNode: "erl-live-scope",
            payloadExample: "Architecture boundary: static const list today; repository injection point ready for REST/Firestore",
          },
        ],
      },
    },
    engineeringDecisions: [
      {
        id: "er-dec-1",
        title: "Self-Contained Typed Catalog Over Unreliable Mock Servers",
        tag: "Reliability & Honesty",
        challenge:
          "Prototype map locators often fail during offline demos when paired with fragile mock APIs or unpaid hosting tiers.",
        decision:
          "Model curated regional emergency entries using strongly typed Dart const objects inside the app while keeping screen props cleanly decoupled from the data source.",
        benefit:
          "Guarantees zero network stalls when opening incident cards and transitions smoothly into native Google Maps pins.",
        tradeOff:
          "Displayed emergencies reflect a static curated set rather than live real-time emergency dispatch feeds.",
      },
      {
        id: "er-dec-2",
        title: "Native Google Maps SDK Marker & Zoom-15 Initial Framing",
        tag: "Spatial Usability",
        challenge:
          "Overly zoomed-out maps obscure street approaches, while static map thumbnails prevent responders from inspecting surrounding roads.",
        decision:
          "Embed interactive google_maps_flutter views initialized directly at Zoom 15 with native Marker InfoWindows.",
        benefit:
          "Gives users immediate street-level orientation plus full pan/zoom capability on arrival.",
        tradeOff:
          "Requires valid Google Maps API key configuration per Android/iOS build target.",
      },
      {
        id: "er-dec-3",
        title: "Deterministic Color & Icon Classification for Stress Triage",
        tag: "Visual Hierarchy",
        challenge:
          "Uniform gray text rows slow down comprehension when someone quickly scans between fire, medical, and traffic incidents.",
        decision:
          "Map emergency types deterministically to high-contrast semantic icon badges across list cards and detail overlays.",
        benefit:
          "Allows rapid visual scanning in under a second on small mobile screens.",
        tradeOff:
          "Requires keeping color contrast disciplined so dark-mode accessibility remains readable.",
      },
    ],
  },
};
