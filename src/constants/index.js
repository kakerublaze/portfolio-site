export const navLinks = [
  {
    path: "/",
    name: "About",
  },
  {
    path: "/projects",
    name: "Projects",
  },
  {
    path: "/experience",
    name: "Experience",
  },
  {
    path: "/blogs",
    name: "Blogs",
  },
];

export const intros = [
  "Software Engineer",
  "Graphic Designer",
  "Web Developer",
  "Problem Solver",
  "Creative Thinker",
  "Coffee Addict",
  "Tech Geek",
];

export const experiences = [
  {
    role: "Technical Instructor (Part-time)",
    year: "2022",
    company: "BCM Career Classes",
    responsibility:
      "Taught programming fundamentals including C, C++, Java, and basic Android development. Focused on logic building, problem-solving, and hands-on practice while mentoring students for academic and practical growth.",
    techstacks: ["C", "C++", "Java", "Android", "Teaching", "Mentorship"],
  },
  {
    role: "Mobile Application Developer (Flutter)",
    year: "Nov 2022 - Dec 2023",
    company: "CodeX Lancers",
    responsibility:
      "Built and shipped 10+ production-ready mobile applications across SaaS, health, AI, logistics, and consumer domains. Implemented real-time chat, voice/video calls, payments, maps, and push notifications while following clean architecture and scalable development practices.",
    techstacks: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST APIs",
      "GetX",
      "Node.js",
      "Google Maps",
    ],
  },
  {
    role: "Mobile Application Developer (Flutter)",
    year: "Dec 2023 - Present",
    company: "CORE EHS",
    responsibility:
      "Developing and maintaining enterprise-grade mobile applications for safety and compliance systems used by large organizations. Worked on QR-based inspections, geo-fencing alerts, escalation workflows, document scanning, OCR, analytics dashboards, and report generation while collaborating with backend and product teams.",
    techstacks: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST APIs",
      "GetX",
      "Android",
      "iOS",
    ],
  },
  {
    role: "Technical Instructor (Vocational Instructor)",
    year: "Sep 2025 - Oct 2025",
    company: "SDJ International College",
    responsibility:
      "Conducted short-term technical sessions on programming fundamentals and mobile development concepts. Guided students through practical examples and industry-oriented development practices.",
    techstacks: ["Java", "Android", "Flutter", "Teaching"],
  },
  {
    role: "Technical Instructor (Vocational Instructor)",
    year: "Jan 2026 - Feb 2026",
    company: "SDJ International College",
    responsibility:
      "Delivered focused workshops and hands-on training sessions on application development and programming concepts, emphasizing real-world use cases and clean coding practices.",
    techstacks: ["Flutter", "Java", "Mobile Development", "Mentorship"],
  },
];

export const projects = [
  // 🥇 Tier 1 — Flagship / Hero Projects
  {
    title: "Pulse: Coaching",
    category: "Healthcare App · Codex Lancers",
    description:
      "Pulse is a production-ready stress management and resilience coaching application built for individuals and organizations. The app leverages biometric intelligence from wearable devices to provide real-time stress insights, personalized coaching, and performance analytics. I worked on core mobile features including wearable integrations, real-time alerts, AI-driven interactions, calendar sync, and social collaboration features, delivering a smooth and reliable user experience on both Android and iOS.",
    techstacks: [
      "Flutter",
      "Firebase",
      "Fitbit",
      "Apple Health",
      "Google Fit",
      "AI Chatbot",
      "Crashlytics",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.pulsebyfierce&pcampaignid=web_share",
    appstore:
      "https://apps.apple.com/in/app/pulse-stress-management/id1616298311",
  },
  {
    title: "Safety Shield",
    category: "Enterprise App · Core EHS",
    description:
      "Safety Shield is an enterprise-grade mobile application designed for industrial safety management, audits, and incident reporting. Built for manufacturing and construction environments, the app enables real-time safety reporting, contractor compliance, geo-fencing, and analytics-driven decision-making. I worked on core mobile features including safety workflows, QR-based inspections, dashboards, document digitization, and reporting to deliver a scalable and reliable solution used in production environments.",
    techstacks: [
      "Flutter",
      "QR Scanner",
      "Geo-fencing",
      "OCR",
      "Analytics",
      "Reports Generation",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.app.safety_shield&pcampaignid=web_share",
  },
  {
    title: "GMR App",
    category: "Safety App · Core EHS",
    description:
      "GMR Safety & Compliance is an enterprise-grade mobile application developed for GMR infrastructure operations. The app enforces strict safety workflows using geo-fencing and geo-tagging, ensuring on-site compliance and authenticated usage. Key features include location-bound image capture with embedded latitude and longitude, image compression, secure role-based authentication, OCR-based document reading for automated attendance, live meter readings, permit creation, toolbox talk checklists, and safety compliance workflows tailored to user roles.",
    techstacks: [
      "Flutter",
      "Firebase",
      "Notifications",
      "REST APIs",
      "Geo-fencing",
      "OCR",
      "Image Processing",
      "Workflow Automation",
    ],
    status: "active",
  },

  // 🥈 Tier 2 — Enterprise & Government Scale
  {
    title: "NTPC Vajra & Surakhi",
    category: "Safety App · Core EHS",
    description:
      "NTPC Vajra and NTPC Surakhi are enterprise safety and compliance mobile applications developed for NTPC power plant operations. The apps support plant-specific safety audits, inspections, incident reporting, surveys, and compliance workflows aligned with NTPC safety standards. I worked on building and customizing core mobile workflows, digital surveys, QR-based inspections, reporting, and analytics to enable effective on-site safety management across multiple NTPC facilities.",
    techstacks: [
      "Flutter",
      "REST APIs",
      "Survey Forms",
      "QR Scanner",
      "Analytics",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.app.vajra_app&pcampaignid=web_share",
    appstore:
      "https://play.google.com/store/apps/details?id=com.ntpc_surakhi&pcampaignid=web_share",
  },
  {
    title: "BSL Kavach",
    category: "Safety App · Core EHS",
    description:
      "BSL Kavach is a plant-specific safety and compliance mobile application built for the Bokaro Steel Limited (BSL) industrial facility. Based on enterprise safety workflows, the app was customized to meet BSL’s internal compliance standards, safety audits, and survey requirements. I worked on implementing plant-specific safety modules, digital surveys, inspection workflows, reporting, and analytics to support on-ground safety operations at scale.",
    techstacks: [
      "Flutter",
      "REST APIs",
      "Survey Forms",
      "QR Scanner",
      "Analytics",
      "PDF / Excel Export",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.bslkavach&pcampaignid=web_share",
  },
  {
    title: "ISP Sankalp",
    category: "Safety App · Core EHS",
    description:
      "ISP Sankalp is an enterprise safety and compliance mobile application developed for the Indian Steel Plant (ISP), a unit of SAIL. The app supports plant-specific safety audits, inspections, surveys, and compliance workflows tailored to ISP’s operational standards. I worked on implementing customized safety modules, inspection flows, survey systems, reporting, and analytics to enable effective on-site safety management in a large industrial environment.",
    techstacks: [
      "Flutter",
      "Firebase",
      "Notifications",
      "REST APIs",
      "Survey Forms",
      "Analytics",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.ispsankalp&pcampaignid=web_share",
  },

  // 🥉 Tier 3 — Startup / Product Engineering
  {
    title: "FAY – Intelligent Assistant",
    category: "AI App · Codex Lancers",
    description:
      "FAY is an AI-powered conversational assistant designed to enhance everyday digital interactions through natural language understanding and task automation. Built as a mobile-first intelligent system, FAY can hold contextual conversations, remember prior interactions, and trigger multiple protocols such as weather updates, music, news, search, and reminders. I worked on the mobile application, AI integrations, and feature workflows to deliver a responsive and intuitive user experience on Android and iOS.",
    techstacks: [
      "Flutter",
      "Firebase",
      "AI Integration",
      "NLP",
      "Notifications",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.uniintel.fay&pcampaignid=web_share",
    appstore: "https://apps.apple.com/in/app/fayjen/id6470971022",
  },
  {
    title: "ROLA.ai",
    category: "Web3 App · Codex Lancers",
    description:
      "ROLA.ai is a Web3-focused mobile application combining community-driven crypto insights, social features, and gamified prediction mechanisms. The platform enables users to participate in predictions, view sentiment-driven signals, engage in community discussions, and interact with digital assets. I worked on maintaining and enhancing the mobile application, handling state management, feature stability, and integrations within a large existing user base and production backend infrastructure.",
    techstacks: [
      "Flutter",
      "REST APIs",
      "In-App Games",
      "Web3",
      "NFTs",
      "In-App Purchase",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.it.rola&pcampaignid=web_share",
    appstore: "https://apps.apple.com/in/app/rola-ai/id1611149435",
  },
  {
    title: "Doit365",
    category: "Logistics App · Codex Lancers",
    description:
      "Doit365 is a logistics-focused mobile application built to streamline shipment tracking, quotation generation, and carrier–shipper coordination. Developed during my time at Codex Lancers, the platform enables real-time communication between stakeholders through chat, voice and video calls, group collaboration, digital contracts, and secure payments, delivering an end-to-end logistics workflow.",
    techstacks: [
      "Flutter",
      "Firebase",
      "Node.js",
      "Real-Time Chat",
      "Voice & Video Calls",
      "Payment Gateway",
      "PDF Generation",
    ],
    status: "discontinued",
  },

  // 🧪 Tier 4 — Specialized / Niche
  {
    title: "Painter Best Friend",
    category: "House & Home · Codex Lancers",
    description:
      "Painter Best Friend was an AR-based mobile application built to help painters and homeowners visualize wall colors, textures, and patterns before execution. The app allowed users to capture wall images, apply real-time color and texture filters, and automatically estimate painting costs based on wall dimensions. I implemented core AR workflows, image processing, and digital quotation features to deliver an interactive and practical design experience.",
    techstacks: [
      "Flutter",
      "OpenCV",
      "Image Processing",
      "AR Visualization",
      "Cost Estimation",
    ],
    status: "discontinued",
  },
  {
    title: "Carecheck™",
    category: "Social App · Codex Lancers",
    description:
      "Carecheck™ is a private, ad-free well-being application designed to help families and loved ones stay meaningfully connected through daily check-ins, reminders, and notifications. Built using FlutterFlow, I worked on background systems including scheduled jobs, notifications, and synchronization logic to ensure reliable reminders, alerts, and status updates across devices.",
    techstacks: [
      "FlutterFlow",
      "Firebase",
      "Node.js",
      "Cron Jobs",
      "Push Notifications",
      "Background Sync",
    ],
    status: "active",
    playstore:
      "https://play.google.com/store/apps/details?id=com.jettsen.carecheck&pcampaignid=web_share",
    appstore: "https://apps.apple.com/in/app/carecheck/id6462418570",
  },
  {
    title: "Engagifii",
    category: "Business App · Codex Lancers",
    description:
      "Engagifii is a government-focused mobile application designed to help organizations track legislative activity and stay informed during committee sessions. The app allows users to view upcoming committee meetings, track bills, access reports, and quickly search public officials to communicate with legislators. I worked on building and maintaining core mobile features to ensure a reliable, secure, and easy-to-use experience for policy and governance workflows.",
    techstacks: [
      "Flutter",
      "REST APIs",
      "Push Notifications",
      "Secure Authentication",
    ],
    status: "discontinued",
    playstore:
      "https://play.google.com/store/apps/details?id=com.engagifii.engagifii&pcampaignid=web_share",
  },

  // 🚀 Tier 5 — Side Project / Builder Mindset
  {
    category: "Side Project",
    title: "Animetrix",
    description:
      "Animetrix was a full-stack anime streaming and downloading platform built with Next.js and MongoDB. The platform scaled to over 10,000 active users before being discontinued due to legal constraints. The project provided deep hands-on experience in building high-traffic applications, performance optimization, email automation, and maintaining zero-downtime deployments.",
    techstacks: [
      "NextJS",
      "TypeScript",
      "MongoDB",
      "Plyr",
      "Nodemailer",
      "Tailwind",
    ],
    status: "discontinued",
    link: "https://github.com/shivabhattacharjee/animetrix-next",
  },
];

export const blogs = [
  // 📝 Blog object structure (for future reference)
  /*
  {
    title: "Blog title goes here",
    category: "Category / Topic",
    description:
      "Short description or summary of the blog post. This will appear in previews and RSS feeds.",
    techstacks: [
      "Flutter",
      "Next.js",
      "System Design",
      "AI",
    ],
    status: "draft | published",
    link: "/blogs/your-blog-slug",
    year: "2026",
  }
  */
];
