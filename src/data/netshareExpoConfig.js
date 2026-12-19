/**
 * Centralized configuration for the permanent NetShare Career Expo hub & QR routes.
 *
 * IMPORTANT PERMANENCE RULE:
 * - Never change values in EXPO_ROUTES after printing QR codes.
 * - To replace a CV, poster, YouTube video, LinkedIn profile, or supervisor detail:
 *   1. Place updated files inside `public/expo/netshare/` (or `public/`).
 *   2. Update the corresponding URL/string in this file only.
 *   3. Redeploy — all 5 permanent URLs and printed QR codes remain identical.
 */

export const EXPO_BASE_URL = "https://portfolio055.vercel.app";

export const EXPO_ROUTES = {
  hub: "/netshare",
  hashimCv: "/netshare/cv/hashim",
  saqlainCv: "/netshare/cv/saqlain",
  poster: "/netshare/poster",
  video: "/netshare/video",
};

export function getPermanentUrl(routePath) {
  return `${EXPO_BASE_URL}${routePath}`;
}

/**
 * Extracts a safe YouTube embed URL from common YouTube link formats
 * (`watch?v=`, `youtu.be/`, `embed/`, `shorts/`).
 */
export function getYouTubeEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    let videoId = "";

    if (host === "youtu.be") {
      videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") || "";
      } else if (
        parsed.pathname.startsWith("/embed/") ||
        parsed.pathname.startsWith("/shorts/")
      ) {
        videoId = parsed.pathname.split("/").filter(Boolean)[1] || "";
      }
    }

    if (!videoId || !/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
  } catch {
    return null;
  }
}

/**
 * Extracts a safe Vimeo embed URL from common Vimeo link formats
 * (`vimeo.com/<id>`, `vimeo.com/<id>/<hash>`, `player.vimeo.com/video/<id>`).
 */
export function getVimeoEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    let videoId = "";
    let unlistedHash = parsed.searchParams.get("h") || "";

    if (host === "vimeo.com") {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parts[0] && /^\d+$/.test(parts[0])) {
        videoId = parts[0];
        if (parts[1] && /^[a-zA-Z0-9]+$/.test(parts[1])) {
          unlistedHash = unlistedHash || parts[1];
        }
      }
    } else if (host === "player.vimeo.com") {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parts[0] === "video" && parts[1] && /^\d+$/.test(parts[1])) {
        videoId = parts[1];
      }
    }

    if (!videoId) return null;
    const params = new URLSearchParams({
      dnt: "1",
      title: "0",
      byline: "0",
      portrait: "0",
    });
    if (unlistedHash && /^[a-zA-Z0-9]+$/.test(unlistedHash)) {
      params.set("h", unlistedHash);
    }
    return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
  } catch {
    return null;
  }
}

/**
 * Checks whether a URL points directly to a browser-playable video file.
 */
export function isDirectVideoUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  const videoExtRegex = /\.(mp4|m4v|webm|mov|ogv|ogg)$/i;
  if (trimmed.startsWith("/")) {
    const pathOnly = trimmed.split("?")[0].split("#")[0];
    return videoExtRegex.test(pathOnly);
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    return videoExtRegex.test(parsed.pathname);
  } catch {
    return false;
  }
}

/**
 * Infers HTML5 video MIME type from a file path or URL.
 */
export function getVideoMimeType(rawUrl) {
  const pathOnly = (rawUrl || "").split("?")[0].split("#")[0].toLowerCase();
  if (pathOnly.endsWith(".webm")) return "video/webm";
  if (pathOnly.endsWith(".ogv") || pathOnly.endsWith(".ogg")) return "video/ogg";
  return "video/mp4";
}

/**
 * Centralized resolver turning `netshareExpoConfig.video` into a playable source.
 */
export function resolveVideoSource(video) {
  const sourceType =
    video?.videoSourceType === "external" ? "external" : "local";

  if (sourceType === "local") {
    const localPath = (video?.localVideoPath || "").trim();
    if (!localPath) {
      return {
        mode: "missing",
        sourceType: "local",
        src: null,
        originalUrl: null,
        provider: "Local MP4",
        mimeType: "video/mp4",
      };
    }
    return {
      mode: "html5",
      sourceType: "local",
      src: localPath,
      originalUrl: localPath,
      provider: "Local MP4",
      mimeType: getVideoMimeType(localPath),
    };
  }

  const externalUrl = (video?.externalVideoUrl || "").trim();
  if (!externalUrl) {
    return {
      mode: "missing",
      sourceType: "external",
      src: null,
      originalUrl: null,
      provider: "External Video",
      mimeType: null,
    };
  }

  const ytEmbed = getYouTubeEmbedUrl(externalUrl);
  if (ytEmbed) {
    return {
      mode: "embed",
      sourceType: "external",
      src: ytEmbed,
      originalUrl: externalUrl,
      provider: "YouTube",
      mimeType: null,
    };
  }

  const vimeoEmbed = getVimeoEmbedUrl(externalUrl);
  if (vimeoEmbed) {
    return {
      mode: "embed",
      sourceType: "external",
      src: vimeoEmbed,
      originalUrl: externalUrl,
      provider: "Vimeo",
      mimeType: null,
    };
  }

  if (isDirectVideoUrl(externalUrl)) {
    return {
      mode: "html5",
      sourceType: "external",
      src: externalUrl,
      originalUrl: externalUrl,
      provider: "Direct Video",
      mimeType: getVideoMimeType(externalUrl),
    };
  }

  return {
    mode: "unsupported",
    sourceType: "external",
    src: null,
    originalUrl: externalUrl,
    provider: "External URL",
    mimeType: null,
  };
}

export const netshareExpoConfig = {
  project: {
    name: "NetShare",
    subtitle: "Controlled Distributed Web Intelligence & Bandwidth Platform",
    eventLabel: "COMSATS Career Expo — Fall 2026",
    institution: "COMSATS University Islamabad",
    department: "Department of Computer Science",
    description:
      "An authorization-gated distributed web testing, regional monitoring, and mobile execution platform. Instead of exposing user devices as open residential proxies, NetShare routes validated GET-only checks over encrypted WebRTC DataChannels to consenting Android participant nodes and settles verified executions atomically in a double-entry credit ledger.",
    liveUrl: "https://netshare-kohl.vercel.app",
    githubUrl: "https://github.com/HashimDev1/netshare",
    heroImage: "/projects/netshare-landing.webp",
    screenshots: [
      {
        src: "/projects/netshare-landing.webp",
        title: "Web Platform Landing",
        caption: "Client and node participant portal entry point.",
      },
      {
        src: "/projects/netshare-performance.webp",
        title: "Performance Telemetry",
        caption: "HTTP status, response latency range, and execution history.",
      },
      {
        src: "/projects/netshare-results.webp",
        title: "Task Results & Evidence",
        caption: "Filterable client workspace displaying settled regional runs.",
      },
      {
        src: "/projects/netshare-mobile-wallet.webp",
        title: "Android Node Earnings",
        caption: "Mobile companion ledger for contributor rewards and payouts.",
      },
    ],
    architecture: [
      {
        step: "01",
        title: "Web Portal (React 19)",
        detail:
          "Platform clients submit authorized checks, configure scheduled monitors, review evidence, and manage credit top-ups via HTTPS REST and Socket.IO.",
      },
      {
        step: "02",
        title: "Orchestration API (Node.js / Express 5)",
        detail:
          "Validates targets against SSRF rules, checks wallet balances inside replica-set transactions, queues work via BullMQ/Redis (with in-memory fallback), and coordinates signaling.",
      },
      {
        step: "03",
        title: "Encrypted P2P Transport (WebRTC + Socket.IO)",
        detail:
          "Socket.IO negotiates SDP/ICE signaling while ephemeral WebRTC DataChannels carry task envelopes and probe evidence directly to consenting Android nodes.",
      },
      {
        step: "04",
        title: "Android Node App (Flutter + Kotlin VpnService)",
        detail:
          "Executes narrow-scope GET-only HTTP checks within user-defined bandwidth caps, battery rules, and a persistent foreground service notification.",
      },
      {
        step: "05",
        title: "Data, ML & Ledger (MongoDB + Flask ML)",
        detail:
          "Stores tasks, evidence, and atomic 70% node / 30% platform double-entry credit settlements in MongoDB, alongside an optional Python scikit-learn node ranker.",
      },
    ],
    features: [
      {
        title: "Regional Web Testing",
        description:
          "Verify website performance, TTFB, accessibility cues, and localization across genuine mobile networks.",
      },
      {
        title: "Consent-First Node App",
        description:
          "Explicit opt-in toggle, Wi-Fi/battery guardrails, foreground visibility, and daily bandwidth limits on Android.",
      },
      {
        title: "Double-Entry Credit Ledger",
        description:
          "Atomic MongoDB transactions with idempotency keys and a transparent 70% node / 30% platform split.",
      },
      {
        title: "SSL & Scheduled Monitors",
        description:
          "Certificate expiry checks plus feature-gated uptime, content-diff, and e-commerce monitor foundations.",
      },
      {
        title: "AI Research & Analysis",
        description:
          "Multi-provider AI synthesis (Gemini, Groq, Cloudflare Workers AI, Cohere) turning raw checks into readable summaries.",
      },
      {
        title: "Top-Up & Digital Marketplace",
        description:
          "Safepay sandbox checkout, manual bank receipt approval workflows, and admin review controls.",
      },
    ],
    techStack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express 5",
      "MongoDB Atlas",
      "Redis / BullMQ",
      "Socket.IO",
      "WebRTC",
      "Flutter",
      "Android Kotlin",
      "VpnService",
      "Python / Flask",
      "scikit-learn",
    ],
  },

  /**
   * Team members & CVs.
   * Replace the PDF in `public/` and update `cvUrl` here without changing routes or QR codes.
   */
  team: {
    hashim: {
      id: "hashim",
      name: "Muhammad Hashim",
      role: "Full-Stack & Mobile Engineer",
      route: EXPO_ROUTES.hashimCv,
      avatar: "/hashim-portrait.webp",
      initials: "MH",
      email: "hashim8611932@gmail.com",
      githubUrl: "https://github.com/HashimDev1",
      linkedinUrl: "https://www.linkedin.com/in/muhammad-hashim-82518b280/",
      cvUrl: "/Muhammad_Hashim_Professional_Resume.pdf",
      cvFileName: "Muhammad_Hashim_Professional_Resume.pdf",
      cvSetupHint: "public/Muhammad_Hashim_Professional_Resume.pdf",
      focus:
        "Backend orchestration, React client & admin portals, WebRTC signaling, credit ledger, and Flutter Android node integration.",
    },
    saqlain: {
      id: "saqlain",
      name: "Saqlain Mushtaq",
      role: "Full-Stack Developer",
      route: EXPO_ROUTES.saqlainCv,
      avatar: null,
      initials: "SM",
      email: "mushtaqsaqlain064@gmail.com",
      githubUrl: null,
      linkedinUrl: "https://www.linkedin.com/in/saqlain-mushtaq-871868269/",
      cvUrl: "/Saqlain_Mushtaq_Resume.pdf",
      cvFileName: "Saqlain_Mushtaq_Resume.pdf",
      cvSetupHint: "public/Saqlain_Mushtaq_Resume.pdf",
      focus:
        "Frontend and backend development for NetShare — React/Vite portals, Node.js/Express REST API, MongoDB/Redis, and Flutter Android integration.",
    },
  },

  /**
   * Supervisor details. Fill in `name`, `title`, and optional `email` / `linkedinUrl`.
   */
  supervisor: {
    name: "Mr. Qasim Malik",
    title: "Project Supervisor",
    department: "Department of Computer Science",
    institution: "COMSATS University Islamabad",
    email: null,
    linkedinUrl: null,
  },

  /**
   * Project Poster.
   * PDF is hosted directly at `public/NetShare_Career_Expo_Banne.pdf`.
   * Optionally add a raster preview image (`netshare-poster.webp`) and set `imageUrl` below.
   */
  poster: {
    title: "NetShare Career Expo Poster",
    description:
      "Academic exhibition poster summarizing NetShare's problem statement, controlled architecture, core services, technology stack, and team credits.",
    imageUrl: null,
    pdfUrl: "/NetShare_Career_Expo_Banne.pdf",
    pdfFileName: "NetShare_Career_Expo_Banner.pdf",
    setupHint: "public/NetShare_Career_Expo_Banne.pdf",
  },

  /**
   * Project Demonstration Video — Supports BOTH local MP4 and external video URLs.
   *
   * How to switch sources (no component changes needed):
   * - Local MP4:    Set `videoSourceType: "local"` and place the H.264/AAC MP4 at
   *                 `public/netshare/video/netshare-demo.mp4`.
   * - External URL: Set `videoSourceType: "external"` and paste a YouTube, Vimeo,
   *                 or direct MP4/WebM URL into `externalVideoUrl`.
   *
   * Recommended limit: keep local MP4 files under ~40 MB for fast git/Vercel deploys.
   * For larger recordings, host externally (Cloudflare R2, Bunny, YouTube Unlisted, Vimeo).
   */
  video: {
    title: "NetShare Project Demonstration",
    description:
      "Walkthrough of the live client portal, task dispatch over WebRTC DataChannels, consenting Android node execution, and credit settlement.",
    videoSourceType: "local", // "local" | "external"
    localVideoPath: "/netshare/video/netshare-demo.mp4",
    externalVideoUrl: null, // Example: YouTube, Vimeo, or https://cdn.example.com/netshare-demo.mp4
    videoThumbnail: "/projects/netshare-landing.webp",
    setupHint:
      "Upload public/netshare/video/netshare-demo.mp4 or switch videoSourceType to 'external' in src/data/netshareExpoConfig.js",
  },
};

export const EXPO_QR_DESTINATIONS = [
  {
    id: "hub",
    label: "All-in-One NetShare",
    subtitle: "Complete Career Expo hub with links to all resources",
    route: EXPO_ROUTES.hub,
    url: getPermanentUrl(EXPO_ROUTES.hub),
    fileSlug: "netshare-all-in-one-qr",
  },
  {
    id: "hashim-cv",
    label: "Muhammad Hashim CV",
    subtitle: "Direct PDF view & download",
    route: EXPO_ROUTES.hashimCv,
    url: getPermanentUrl(EXPO_ROUTES.hashimCv),
    fileSlug: "netshare-hashim-cv-qr",
  },
  {
    id: "saqlain-cv",
    label: "Saqlain Mushtaq CV",
    subtitle: "Direct PDF view & download",
    route: EXPO_ROUTES.saqlainCv,
    url: getPermanentUrl(EXPO_ROUTES.saqlainCv),
    fileSlug: "netshare-saqlain-cv-qr",
  },
  {
    id: "poster",
    label: "Project Poster",
    subtitle: "Full-size poster preview & PDF download",
    route: EXPO_ROUTES.poster,
    url: getPermanentUrl(EXPO_ROUTES.poster),
    fileSlug: "netshare-poster-qr",
  },
  {
    id: "video",
    label: "Project Video",
    subtitle: "Embedded project demonstration video",
    route: EXPO_ROUTES.video,
    url: getPermanentUrl(EXPO_ROUTES.video),
    fileSlug: "netshare-video-qr",
  },
];
