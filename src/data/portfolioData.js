export const siteConfig = {
  brand: "Hashim",
  fullName: "Muhammad Hashim",
  email: "hashim8611932@gmail.com",
  phone: "+92 3357244455",
  location: "Islamabad, Pakistan",
  github: "https://github.com/HashimDev1",
  linkedin: "https://www.linkedin.com/in/muhammad-hashim-82518b280/",
  resumeUrl: "/Muhammad_Hashim_Professional_Resume.pdf",
  liveUrl: "https://portfolio055.vercel.app/",
};

export const services = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Build a professional online presence or a complete platform to run your business.",
    capabilities: "Websites · SaaS · Marketplaces",
    image: "/services/web-apps.webp",
  },
  {
    id: "mobile-applications",
    title: "Mobile Applications",
    description:
      "Bring your services closer to customers with intuitive mobile experiences.",
    capabilities: "Business Apps · Mobile Products",
    image: "/services/mobile-apps.webp",
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    description:
      "Save time and simplify repetitive business operations with intelligent systems.",
    capabilities: "AI Assistants · Automated Workflows",
    image: "/services/ai-automation.webp",
  },
];

export const projects = [
  {
    slug: "netshare",
    featured: true,
    name: "NetShare",
    category: "Web Intelligence Platform",
    subtitle: "Web & Android Distributed Testing Ecosystem",
    shortDescription:
      "A platform designed to help businesses test website accessibility, monitor performance and understand online experiences across different locations.",
    image: "/projects/netshare-landing.webp",
    liveUrl: "https://netshare-kohl.vercel.app",
    githubUrl: "https://github.com/HashimDev1/netshare",
    overview:
      "NetShare connects organizations that need real-world website checks across regions with participating Android node owners who share unused bandwidth under explicit daily limits. Every task is domain-validated, dispatched over encrypted WebRTC DataChannels, and settled through a double-entry credit ledger.",
    challenge:
      "Centralized cloud servers sit in predictable data centers that websites often block or serve generic content to, making regional testing unreliable. At the same time, peer bandwidth tools frequently lack user-side bandwidth caps and transparent task controls.",
    solution:
      "I designed and built a unified ecosystem combining a React web portal for clients and administrators, a Node.js and Express task orchestration server, a Python node-scoring service, and a Flutter Android participant app with scoped traffic routing and user-defined limits.",
    customerBenefits: [
      "Verify how websites load, render, and behave across real regional networks",
      "Run scheduled checks for uptime, content changes, SSL certificates, and product availability",
      "Synthesize test results with an integrated AI research assistant",
      "Give mobile contributors transparent bandwidth caps and credit tracking",
    ],
    features: [
      "Regional performance, accessibility, localization, and SSL/TLS inspection tasks",
      "Scheduled recurring monitors for uptime, content diffs, and e-commerce tracking",
      "Browser page inspection with DOM extraction and stored screenshot evidence",
      "Multi-provider AI Research Agent (Gemini, Groq, Cloudflare Workers AI, Cohere) with fallback",
      "Flutter Android node companion app with daily bandwidth caps, speed limits, and earnings wallet",
      "Credit wallet with Safepay sandbox checkout, manual receipt review, and digital marketplace",
    ],
    contribution: [
      "Designed the end-to-end architecture across the web client, admin portal, API server, and mobile node app",
      "Built the React client and admin interfaces for task submission, scheduled monitors, and payout review",
      "Implemented the Express API, BullMQ task queue, WebRTC signaling, and credit ledger models",
      "Developed the Flutter Android node app with Kotlin foreground service and VpnService integration",
    ],
    architecture:
      "React 19 web portal communicates over HTTPS REST and Socket.IO with a Node.js/Express 5 backend. Tasks queue through BullMQ/Redis, get ranked by a Python Flask/scikit-learn microservice, execute on consenting Flutter Android nodes over WebRTC DataChannels, and persist in MongoDB.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Flutter",
      "Android Kotlin",
      "WebRTC",
      "Socket.IO",
      "BullMQ",
      "Python / scikit-learn",
    ],
    gallery: [
      {
        label: "Web Platform",
        src: "/projects/netshare-landing.webp",
        caption: "Live NetShare web platform landing interface (netshare-kohl.vercel.app).",
      },
      {
        label: "Client Workspace",
        src: "/projects/netshare-dashboard.webp",
        caption: "Client operations workspace with task overview and regional availability.",
      },
      {
        label: "Wallet & Ledger",
        src: "/projects/netshare-wallet.webp",
        caption: "Credit wallet and auditable transaction ledger.",
      },
      {
        label: "Android Node App",
        src: "/projects/netshare-mobile-node.webp",
        caption: "Flutter Android participant app for bandwidth limits, speed caps, and telemetry.",
      },
      {
        label: "Mobile Earnings",
        src: "/projects/netshare-mobile-wallet.webp",
        caption: "Android app Earnings & Wallet view for tracking payouts and history.",
      },
    ],
  },
  {
    slug: "smart-repair-marketplace",
    featured: false,
    name: "Smart Repair Marketplace",
    category: "Service Marketplace",
    subtitle: "Two-Sided Repair Marketplace & AI Diagnostics",
    shortDescription:
      "Connecting customers with repair professionals through an easier, more transparent service process.",
    image: "/projects/repair-marketplace.webp",
    liveUrl: null,
    githubUrl: "https://github.com/HashimDev1/repair-system",
    overview:
      "Smart Repair Marketplace gives homeowners and device owners a structured way to post repair requests with photos and budgets while allowing local technicians to browse open jobs and submit competitive offers. Alongside the MERN web application, a Flutter mobile companion integrates Gemini 1.5 Flash to help estimate repair categories and price ranges.",
    challenge:
      "Customers rarely know fair market rates before calling a technician, and independent repair professionals struggle to find consistent work without paying agency middlemen.",
    solution:
      "Built role-separated customer and vendor workflows where customers upload issue details and device photos, compare incoming bids alongside technician reviews, and track repair progress through completion—paired with AI-assisted cost guidance in the mobile app.",
    customerBenefits: [
      "Post repair jobs with photos and expected budgets in minutes",
      "Compare multiple technician offers transparently before choosing",
      "Track repair progress from acceptance to completion and review",
    ],
    features: [
      "Customer repair job posting with multi-image device uploads and budget fields",
      "Vendor job discovery feed and competitive offer submission",
      "Role-based customer and vendor dashboards with JWT authentication",
      "Job assignment, progress status tracking, payment confirmation, and reviews",
      "Companion Flutter & Firebase app with Gemini AI issue categorization and price estimation",
    ],
    contribution: [
      "Designed and built the Node.js, Express, and MongoDB REST API with Multer image uploads",
      "Developed the React frontend across customer job management and vendor marketplace flows",
      "Built the Flutter, Firebase, and Gemini AI diagnostic companion with custom input validation",
    ],
    architecture:
      "React + Tailwind web client backed by Express/Node.js REST APIs and MongoDB; companion Flutter mobile app organized into UI, Provider state, Dart services, and Firestore data models.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Multer",
      "Flutter",
      "Firebase",
      "Gemini AI",
    ],
    gallery: [
      {
        label: "Platform Overview",
        src: "/projects/repair-marketplace.webp",
        caption: "Smart Repair Marketplace web interface and three-step customer/vendor workflow.",
      },
    ],
  },
  {
    slug: "agrirent",
    featured: false,
    name: "AgriRent",
    category: "Equipment Marketplace",
    subtitle: "Geospatial Farm Machinery Rental Platform",
    shortDescription:
      "Helping farmers access agricultural machinery without the cost of purchasing expensive equipment.",
    image: "/projects/agrirent.webp",
    liveUrl: "https://agrirent-x6w8.onrender.com",
    githubUrl: "https://github.com/HashimDev1/AgriRent",
    overview:
      "AgriRent is a full-stack equipment rental marketplace connecting farmers with nearby verified owners of tractors, harvesters, seed drills, and water pumps at transparent daily rates.",
    challenge:
      "Small-scale farmers face steep upfront costs to buy seasonal equipment, while machinery owners often have equipment sitting idle between harvests without a trusted local booking system.",
    solution:
      "Created a three-role platform (Farmer, Equipment Owner, Administrator) featuring location-based proximity search, automated booking overlap checks, invoice payment logging, and dispute handling.",
    customerBenefits: [
      "Locate available machinery nearby by category, city, daily rate, and GPS distance",
      "Prevent double-bookings with built-in schedule conflict verification",
      "Manage approvals, rental pickups, returns, reviews, and disputes in one place",
    ],
    features: [
      "Role-based portals for Farmers, Equipment Owners, and Administrators",
      "MongoDB 2dsphere geospatial proximity filtering and category search",
      "Full booking lifecycle from request and owner approval to pickup and return completion",
      "Payment slip logging for EasyPaisa, JazzCash, and bank transfers",
      "Automated rating aggregation and admin dispute resolution console",
    ],
    contribution: [
      "Architected role-separated React Router views and modular Express controllers/routes",
      "Implemented 2dsphere geospatial queries and booking conflict detection",
      "Configured unified Render deployment serving the API and React SPA together",
    ],
    architecture:
      "React + Tailwind CSS SPA communicating with an Express REST API organized by user role and backed by MongoDB with 2dsphere geospatial indexes.",
    techStack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose 2dsphere",
      "JWT",
    ],
    gallery: [
      {
        label: "Live Marketplace",
        src: "/projects/agrirent.webp",
        caption: "Live AgriRent platform (agrirent-x6w8.onrender.com).",
      },
    ],
  },
  {
    slug: "voiceforge-studio",
    featured: false,
    name: "VoiceForge Studio",
    category: "AI Audio Studio",
    subtitle: "Long-Form AI Voice-Over & Production Workspace",
    shortDescription:
      "Simplifying long-form voiceover production and audio workflows for content creators.",
    image: "/projects/voiceforge.webp",
    liveUrl: "https://voiceforge-cl1w.onrender.com",
    githubUrl: "https://github.com/HashimDev1/VoiceForge",
    overview:
      "VoiceForge Studio turns long documentary and video scripts into structured, chapter-grouped narration clips. Creators can edit individual lines, regenerate specific clips, and export merged master MP3 files or CapCut-ready ZIP archives.",
    challenge:
      "Producing 10–30 minute narrations via text-to-speech APIs manually requires splitting scripts carefully, handling rate limits, and stitching dozens of separate audio clips together.",
    solution:
      "Built a TypeScript studio with a smart speech-chunking engine that splits text along natural sentence boundaries, proxies Fish Audio TTS calls through a rate-limited backend queue, and merges clips server-side.",
    customerBenefits: [
      "Convert long scripts into chapter-organized narration without manual splitting",
      "Edit and regenerate single lines inline instead of re-rendering an entire recording",
      "Export a merged master MP3 or full clip bundle ready for video editing timelines",
    ],
    features: [
      "Smart speech chunking preserving dates, abbreviations, and dialogue quotes",
      "Automatic chapter header detection and drag-and-drop clip ordering",
      "Secure backend TTS API proxy with concurrency limits and retry backoff",
      "Inline clip editing, single-clip regeneration, and custom pause spacing",
      "Server-side MP3 concatenation and ZIP bundle export",
    ],
    contribution: [
      "Designed and built the full-stack TypeScript application across React and Express",
      "Implemented the script chunking engine, chapter parser, and queued TTS integration",
      "Built audio frame merging and ZIP archive export endpoints",
    ],
    architecture:
      "React 18 + TypeScript + Tailwind CSS client paired with a TypeScript Express backend proxy, concurrency-limited TTS queue, and Archiver export pipeline.",
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Fish Audio API",
      "Archiver",
    ],
    gallery: [
      {
        label: "Studio Workspace",
        src: "/projects/voiceforge.webp",
        caption: "Live VoiceForge Studio workspace (voiceforge-cl1w.onrender.com).",
      },
    ],
  },
  {
    slug: "vidforge-media-app",
    featured: false,
    name: "VidForge",
    category: "Media Processing App",
    subtitle: "Online Video & Audio Processing Workspace",
    shortDescription:
      "Making video and audio processing simpler through an accessible online workspace.",
    image: "/projects/vidforge.webp",
    liveUrl: "https://youtube-videos-downloader-tool.onrender.com",
    githubUrl: "https://github.com/HashimDev1/YouTube-Videos-Downloader-Tool",
    overview:
      "VidForge gives users a clean browser workspace to inspect video details, choose MP4 video or MP3 audio formats across available resolutions, queue concurrent jobs, and split long videos into smaller ZIP-packaged segments.",
    challenge:
      "Extracting clean audio or splitting long video files typically requires command-line media tools or cluttered desktop software.",
    solution:
      "Built a clean web interface backed by a modular Node.js and Express service layer wrapping yt-dlp and FFmpeg with real-time job progress tracking and automated ZIP packaging.",
    customerBenefits: [
      "Inspect video title, thumbnail, duration, and available formats before processing",
      "Choose MP4 video resolutions or MP3 audio extraction with live status feedback",
      "Split long videos into fixed-length chunks delivered in a single ZIP download",
    ],
    features: [
      "Video metadata lookup (title, thumbnail, duration, channel, available qualities)",
      "MP4 video and MP3 audio processing via yt-dlp and FFmpeg",
      "Optional long-video segment splitting packaged via Archiver ZIP",
      "Concurrent download queue and real-time progress reporting",
    ],
    contribution: [
      "Built modular Node.js routes and dedicated yt-dlp, FFmpeg, and ZIP service layers",
      "Designed the responsive single-page workspace for format selection and queue tracking",
      "Configured Render deployment build scripts for Python, yt-dlp, and FFmpeg",
    ],
    architecture:
      "Responsive HTML/CSS/JavaScript client backed by Express routes and service wrappers orchestrating yt-dlp, FFmpeg, and Archiver.",
    techStack: [
      "Node.js",
      "Express",
      "yt-dlp",
      "FFmpeg",
      "Archiver",
      "JavaScript",
    ],
    gallery: [
      {
        label: "Web Workspace",
        src: "/projects/vidforge.webp",
        caption: "Live VidForge media processing workspace (youtube-videos-downloader-tool.onrender.com).",
      },
    ],
  },
];

export const mobileApps = [
  {
    slug: "city-bus-route-app",
    name: "City Bus Route Management",
    category: "Mobile Application",
    shortDescription:
      "Helping transit coordinators and commuters register bus routes, driver details, and live route availability.",
    overview:
      "A cross-platform Flutter mobile application connected to Firebase Realtime Database for registering urban bus routes, tracking assigned drivers and service areas, and monitoring active or inactive route statuses.",
    challenge:
      "Local transit routes and schedule status changes are frequently tracked manually, making it hard for operators and riders to see which routes are active.",
    solution:
      "Built a two-screen Flutter workflow for structured bus route entry and real-time route monitoring synchronized with Firebase Realtime Database.",
    customerBenefits: [
      "Register bus numbers, driver names, and route coverage areas quickly",
      "Toggle and monitor active vs. inactive route statuses in real time",
    ],
    features: [
      "Structured bus route registration form with validation",
      "Real-time synchronization with Firebase Realtime Database",
      "Dedicated route monitoring view with status filtering",
    ],
    contribution: [
      "Designed and implemented Flutter UI screens and form validation",
      "Integrated Firebase Realtime Database read/write synchronization",
    ],
    architecture:
      "Flutter Dart application connected directly to Firebase Realtime Database with timestamped route records.",
    techStack: ["Flutter", "Dart", "Firebase Realtime Database", "Intl"],
  },
  {
    slug: "emergency-rescue-locator",
    name: "Emergency Rescue Locator",
    category: "Mobile Application",
    shortDescription:
      "Helping users locate nearby emergency response points and view incident coordinates on an interactive map.",
    overview:
      "A Flutter mobile application that organizes nearby emergency incidents—fire, road accident, medical, and rescue alerts—by distance and lets users open exact GPS coordinates on an interactive Google Map.",
    challenge:
      "During urgent situations, users need immediate visibility into categorized nearby emergency points and clear map navigation.",
    solution:
      "Built a clean, color-coded incident directory paired with a Google Maps detail screen plotting exact incident coordinates.",
    customerBenefits: [
      "Scan categorized emergency types and distances at a glance",
      "Open exact incident coordinates on an interactive map in one tap",
    ],
    features: [
      "Categorized emergency feed (Fire, Road Accident, Medical, Rescue)",
      "Distance indicators and color-coded visual markers",
      "Interactive Google Maps detail view for selected locations",
    ],
    contribution: [
      "Built the Flutter incident list, typed location model, and Google Maps detail integration",
    ],
    architecture:
      "Flutter Dart application using typed EmergencyLocation models and `google_maps_flutter` map rendering.",
    techStack: ["Flutter", "Dart", "Google Maps SDK"],
  },
];

export const allCaseStudies = [...projects, ...mobileApps];
