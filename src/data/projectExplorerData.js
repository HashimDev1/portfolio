/**
 * Product Explorer metadata for each `/work/:slug` project detail page.
 * Keeps customer-focused overview copy, subtle product accents, and verified
 * screenshot galleries separated from rendering components.
 */

export const projectExplorerData = {
  netshare: {
    headline: "Real networks. Real insights.",
    heroDescription:
      "Understand how your website performs across different locations, monitor changes and turn network observations into useful insights.",
    accent: {
      light: "#0284C7",
      dark: "#38BDF8",
      secondaryLight: "#7C3AED",
      secondaryDark: "#8B5CF6",
      badgeTextLight: "#0369A1",
      badgeTextDark: "#7DD3FC",
    },
    overview: {
      whatItDoes:
        "NetShare lets organizations verify how websites load, render, and respond for everyday visitors across different geographic networks—combining real-device regional checks with automated monitoring and clear reporting.",
      whoItIsFor:
        "Digital product teams, online retailers, growth marketers, and QA leads who need visibility beyond a single cloud data center—alongside Android device owners who opt in under strict daily bandwidth limits.",
      businessProblem:
        "Testing websites strictly from central cloud servers frequently triggers datacenter blocks or serves generic responses, masking slow load times, broken localization, or regional downtime that actual customers experience.",
      benefits: [
        "Regional website accessibility — confirm pages load cleanly across real regional networks.",
        "Website performance monitoring — track load responsiveness and HTTP response consistency across locations.",
        "Content and localization observations — spot unexpected regional text, redirects, or page differences.",
        "AI-assisted result interpretation — summarize diagnostic findings clearly where provider integrations are enabled.",
      ],
    },
    tourGallery: [
      {
        src: "/projects/netshare-landing.webp",
        title: "Product Landing Page",
        description:
          "Public storefront introducing regional testing workflows for client teams and consent-first rules for Android participants.",
      },
      {
        src: "/projects/netshare-performance.webp",
        title: "Performance Results & Telemetry",
        description:
          "Detailed run inspection capturing HTTP status, average response latency, range spread, and per-execution history.",
      },
      {
        src: "/projects/netshare-results.webp",
        title: "Task Results & Execution History",
        description:
          "Filterable client workspace displaying settled task records, regional breakdown, latency observations, and status tracking.",
      },
      {
        src: "/projects/netshare-mobile-wallet.webp",
        title: "Android Node Participant App",
        description:
          "Companion mobile interface showing contributor wallet ledger, reward settlement transparency, and withdrawal safeguards.",
      },
    ],
  },

  "smart-repair-marketplace": {
    headline: "Fair quotes. Reliable repairs.",
    heroDescription:
      "Connect customers needing home or appliance repairs with verified local technicians through photo-backed job posts, transparent bids, and tracked progress.",
    accent: {
      light: "#1E3A8A",
      dark: "#60A5FA",
      secondaryLight: "#1D4ED8",
      secondaryDark: "#93C5FD",
      badgeTextLight: "#1E3A8A",
      badgeTextDark: "#93C5FD",
    },
    overview: {
      whatItDoes:
        "Smart Repair Marketplace structures the entire local repair lifecycle—letting homeowners post repair needs with photos, review competing technician quotes side by side, and follow job progress through completion.",
      whoItIsFor:
        "Homeowners, landlords, and device owners tired of vague phone estimates, paired with skilled independent repairers seeking consistent work without agency markups.",
      businessProblem:
        "Hiring repair technicians traditionally means calling multiple numbers blindly, explaining symptoms repeatedly, and having no clear price or accountability once work begins.",
      benefits: [
        "Upload clear fault descriptions and device photos in one structured request.",
        "Compare itemized technician bids alongside ratings before selecting someone.",
        "Track job milestones cleanly from acceptance through payment and completion.",
        "Preview realistic repair cost ranges privately in the companion mobile intake.",
      ],
    },
    tourGallery: [
      {
        src: "/projects/repair-marketplace.webp",
        title: "Customer & Technician Marketplace Workspace",
        description:
          "Landing experience introducing photo-backed job posting, vendor bid comparison, and tracked completion milestones.",
      },
    ],
  },

  agrirent: {
    headline: "Nearby equipment. On demand.",
    heroDescription:
      "Help farmers locate tractors, harvesters, and field implements nearby with transparent daily rates, conflict-free dates, and owner-verified approvals.",
    accent: {
      light: "#059669",
      dark: "#10B981",
      secondaryLight: "#047857",
      secondaryDark: "#34D399",
      badgeTextLight: "#065F46",
      badgeTextDark: "#6EE7B7",
    },
    overview: {
      whatItDoes:
        "AgriRent bridges equipment owners and working farmers—making nearby tractors, harvesters, sprayers, and seed drills searchable by proximity, daily cost, and real calendar availability.",
      whoItIsFor:
        "Small-to-mid-scale farmers who need seasonal machinery without heavy ownership debt, alongside equipment owners looking to earn reliable rental income during idle weeks.",
      businessProblem:
        "Purchasing agricultural machinery outright locks away capital for equipment used only weeks per year, while informal local rentals suffer from double-bookings and unclear pricing.",
      benefits: [
        "Find nearby tractors and attachments filtered by distance, category, and daily budget.",
        "Eliminate scheduling clashes with automatic booking date conflict checks.",
        "Support local payment reality cleanly through receipt slips and owner verification.",
        "Maintain rental accountability with verified reviews and structured dispute resolution.",
      ],
    },
    tourGallery: [
      {
        src: "/projects/agrirent-hero.webp",
        title: "AgriRent Marketplace Landing",
        description:
          "Customer storefront introducing verified regional machinery owners, transparent daily rental pricing, and direct booking approvals.",
      },
      {
        src: "/projects/agrirent-categories.webp",
        title: "Machinery Categories & Fleet",
        description:
          "Categorized seasonal fleet catalog covering Tractors, Harvesters, Cultivators, Ploughs, Seed Drills, Sprayers, and Water Pumps.",
      },
      {
        src: "/projects/agrirent-workflow.webp",
        title: "Three-Step Rental Workflow",
        description:
          "Customer journey guiding farmers from searching machinery and conflict-checked booking requests to pickup and post-return reviews.",
      },
      {
        src: "/projects/agrirent-equipment-detail.webp",
        title: "Equipment Details & Schedule Request",
        description:
          "Verified equipment page showing daily rental rates, security deposit terms, owner details, city location, and live booking trigger.",
      },
    ],
    autoAdvanceMs: 1000,
  },

  "voiceforge-studio": {
    headline: "Long scripts. Studio audio.",
    heroDescription:
      "Turn lengthy video or documentary scripts into balanced voiceover segments you can edit line by line and export as clean master tracks.",
    accent: {
      light: "#7C3AED",
      dark: "#8B5CF6",
      secondaryLight: "#6D28D9",
      secondaryDark: "#A78BFA",
      badgeTextLight: "#6D28D9",
      badgeTextDark: "#C4B5FD",
    },
    overview: {
      whatItDoes:
        "VoiceForge Studio streamlines long-form AI narration by breaking long manuscripts naturally at sentence boundaries, generating clip-by-clip speech, and stitching approved takes cleanly.",
      whoItIsFor:
        "Documentary creators, YouTube storytellers, course authors, and audio producers working with 10-to-30-minute narration scripts.",
      businessProblem:
        "Generating long voiceovers in one shot triggers voice limits, awkward phrasing breaks, and costly full-script regenerations whenever a single brand name is mispronounced.",
      benefits: [
        "Split long manuscripts automatically along natural punctuation and sentence breaks.",
        "Audition individual segments inline and regenerate just one imperfect line cleanly.",
        "Export a seamlessly stitched single master file or numbered stems in a ZIP bundle.",
        "Switch between commercial cloud voices and open-source speech helpers in one studio.",
      ],
    },
    tourGallery: [
      {
        src: "/projects/voiceforge-hub.webp",
        title: "Core Services Hub",
        description:
          "Studio launcher organizing Caption Studio, AI Metadata Cleaner, Clone Voice, Open-Source TTS, Fish Audio Studio, Voice Translator, and Script Studio.",
      },
      {
        src: "/projects/voiceforge-script-studio.webp",
        title: "Script Studio & Speech Controls",
        description:
          "Long-form narration workspace featuring genre presets, speech direction tags, multi-take versioning, speed pacing, and MP3/WAV export.",
      },
      {
        src: "/projects/voiceforge-caption-studio.webp",
        title: "Caption Studio",
        description:
          "Automated video captioning workflow pairing 86 preset cinematic typography looks with alignment, sizing, and motion styling controls.",
      },
      {
        src: "/projects/voiceforge-clone-voice.webp",
        title: "Clone Voice Studio",
        description:
          "Neural voice cloning workspace with saved character voice profiles, quick language testing samples, and offline character speech preview.",
      },
      {
        src: "/projects/voiceforge-metadata-cleaner.webp",
        title: "AI Metadata Cleaner",
        description:
          "Client-side provenance utility removing EXIF, IPTC, XMP tags, and C2PA manifests locally across video, audio, and image files.",
      },
    ],
    autoAdvanceMs: 1000,
  },

  "vidforge-media-app": {
    headline: "Clean media. Zero clutter.",
    heroDescription:
      "Inspect supported video links, choose exact MP4 or MP3 formats, split long recordings cleanly, and download packaged outputs from one clean workspace.",
    accent: {
      light: "#27272A",
      dark: "#E4E4E7",
      secondaryLight: "#52525B",
      secondaryDark: "#A1A1AA",
      badgeTextLight: "#18181B",
      badgeTextDark: "#F4F4F5",
    },
    overview: {
      whatItDoes:
        "VidForge replaces ad-laden converter websites and complex terminal commands with a clean single workspace for inspecting video streams, extracting audio, and splitting long clips.",
      whoItIsFor:
        "Social media editors, educators, and content teams who routinely package audio extracts or fixed-length clips for mobile timelines.",
      businessProblem:
        "Downloading clean media or cutting hour-long talks into short 2-minute segments usually forces non-technical users through pop-up sites or manual CLI syntax.",
      benefits: [
        "Preview genuine video metadata, thumbnails, and available resolutions before starting.",
        "Extract clean MP3 audio or select specific playlist items from one interface.",
        "Automatically split long videos into timed chunks delivered in a single ZIP archive.",
        "Follow real-time progress stages with clear human-readable status feedback.",
      ],
    },
    tourGallery: [
      {
        src: "/projects/vidforge.webp",
        title: "VidForge Online Media Workspace",
        description:
          "Clean browser interface for URL inspection, resolution selection, MP3 conversion, chunk duration setup, and download tracking.",
      },
    ],
  },

  "city-bus-route-app": {
    headline: "Live routes. Clear dispatch.",
    heroDescription:
      "Give transit coordinators an instant mobile board to register bus assignments, toggle active routes, and keep schedules synchronized across devices.",
    accent: {
      light: "#0284C7",
      dark: "#38BDF8",
      secondaryLight: "#0369A1",
      secondaryDark: "#7DD3FC",
      badgeTextLight: "#0369A1",
      badgeTextDark: "#7DD3FC",
    },
    overview: {
      whatItDoes:
        "City Bus Route Management replaces clipboard logs and phone check-ins with a lightweight Flutter mobile app synchronized in real time across operator phones.",
      whoItIsFor:
        "Local transit coordinators, shuttle dispatchers, and fleet managers overseeing daily urban routes and driver assignments.",
      businessProblem:
        "Small fleet teams struggle to maintain an up-to-date snapshot of active buses versus out-of-service vehicles across shifts without maintaining expensive custom servers.",
      benefits: [
        "Log bus numbers, driver names, and route coverage areas in seconds.",
        "See route availability update immediately across connected operator devices.",
        "Flip buses between Active and Inactive operational states with one tap.",
        "Clear completed inactive entries at shift turnover without touching active routes.",
      ],
    },
    tourGallery: [],
  },

  "emergency-rescue-locator": {
    headline: "Fast triage. Instant map pins.",
    heroDescription:
      "Organize categorized emergency spots cleanly so users scan critical incident types immediately and open exact street map coordinates in one tap.",
    accent: {
      light: "#0284C7",
      dark: "#38BDF8",
      secondaryLight: "#1D4ED8",
      secondaryDark: "#60A5FA",
      badgeTextLight: "#0369A1",
      badgeTextDark: "#7DD3FC",
    },
    overview: {
      whatItDoes:
        "Emergency Rescue Locator presents categorized incident locations—Fire, Road Accident, Medical, and Rescue—in a clean color-coded mobile list paired with native Google Maps coordinates.",
      whoItIsFor:
        "Mobile users and coordinators demonstrating rapid visual incident triage paired with street-level interactive map navigation.",
      businessProblem:
        "Plain uncategorized lists slow recognition under urgency, while static map thumbnails prevent inspecting surrounding access roads cleanly.",
      benefits: [
        "Recognize Fire, Medical, Road Accident, and Rescue points via color-coded badges.",
        "Tap any incident entry to jump straight to interactive native Google Maps coordinates.",
        "Pan and zoom surrounding streets directly from the detail map screen.",
        "Zero waiting time thanks to cleanly modeled instant local incident records.",
      ],
    },
    tourGallery: [],
  },
};
