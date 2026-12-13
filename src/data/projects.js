export const projects = [
  {
    id: "indlela",
    title: "Indlela",
    tagline: "Youth Career & Work-Readiness Portal",
    description:
      "Helps unemployed South African youth transition into tech and formal careers through structured skill roadmaps, CV readiness tools, and 1-on-1 mentor matching.",
    fullDescription:
      "Engineered to tackle youth unemployment by replacing fragmented job searches with guided career roadmaps, milestone tracking, and mentor matching. Built with ASP.NET Core 8 MVC, Entity Framework Core, and SQL Server, featuring role-based portals for mentees and mentors and deployed on Microsoft Azure.",
    tags: ["C#", "ASP.NET Core 8", "SQL Server", "MVC", "Tailwind CSS"],
    image: "/images/indlela.png",
    liveUrl: "https://indlela-theway-c5ewandbgbd4g0fe.southafricanorth-01.azurewebsites.net",
    githubUrl: "https://github.com/Nandi288/Indlela",
    featured: true,
    iconType: "web",
  },
  {
    id: "vision-scribe",
    title: "VisionScribe",
    tagline: "AI Image Analysis & Alt-Text Generator",
    description:
      "Automates image captioning, object tagging, and accessibility alt-text generation for media uploads using Azure Computer Vision and cached cloud storage.",
    fullDescription:
      "Solves manual media cataloging and web accessibility bottlenecks by processing uploaded images through Azure Cognitive Services to generate human-readable descriptions and confidence-scored tags. Backed by Azure Blob Storage and an IMemoryCache layer in .NET 8 to eliminate redundant API calls and cut response latency.",
    tags: ["C#", "ASP.NET Core", "Azure AI", "Blob Storage", "IMemoryCache"],
    image: "/images/vision-scribe.png",
    liveUrl: "#",
    githubUrl: "https://github.com/Nandi288/PhotoDescriberApp",
    featured: true,
    iconType: "ai",
  },
  {
    id: "her-cycle",
    title: "HerCycle Marketplace",
    tagline: "Women's Health B2B Commerce Platform",
    description:
      "Connects female-owned wellness brands with customers through a curated menstrual-health storefront integrated with cycle-tracking workflows.",
    fullDescription:
      "Architected under sprint constraints for the KZN Imbokodo Women's Hackathon to give local female entrepreneurs a dedicated digital sales channel. Combines vendor onboarding, product catalog management, and cycle-aware product recommendations in a full-stack ASP.NET MVC and SQL Server solution.",
    tags: ["C#", "ASP.NET MVC", "SQL Server", "Marketplace"],
    image: "/images/Hercycle.png",
    liveUrl: "#",
    githubUrl: "https://github.com/Nandi288/HerCycle",
    featured: true,
    iconType: "cart",
  },
  {
    id: "eco-rewards",
    title: "Eco Rewards System",
    tagline: "Municipal Recycling & Rewards Tracker",
    description:
      "Incentivizes community glass and e-waste recycling in eThekwini by converting verified drop-offs into redeemable points, live analytics, and audit exports.",
    fullDescription:
      "Built to boost local recycling participation across Durban drop-off sites by turning waste weights into trackable reward points. Features interactive Chart.js environmental impact dashboards, automated PDF drop-off receipts via iTextSharp, and downloadable Excel compliance reports generated with EPPlus.",
    tags: ["C#", "ASP.NET MVC", "SQL Server", "Chart.js", "iTextSharp", "EPPlus"],
    image: "/images/Ecorewards.png",
    liveUrl: "https://ecorewards-sa-cmeeangqfzegcfcg.centralindia-01.azurewebsites.net",
    githubUrl: "https://github.com/Nandi288/SmartRecyclingRewardsSystem",
    featured: true,
    iconType: "leaf",
  },
  {
    id: "student-management",
    title: "Student Management System",
    tagline: "Cloud-Native Academic Records Portal",
    description:
      "Streamlines student enrollment, document uploads, and role-based academic administration with Google/GitHub single sign-on on Microsoft Azure.",
    fullDescription:
      "Designed as a scalable, multi-role academic administration portal supporting students, lecturers, and registrars. Implements OAuth 2.0 authentication (Google and GitHub), fine-grained Role-Based Access Control (RBAC), low-latency Azure Cosmos DB storage, and time-limited SAS tokens for secure Blob Storage document access.",
    tags: ["ASP.NET Core", "Azure", "Cosmos DB", "OAuth 2.0", "RBAC"],
    image: "/images/future-tech.png",
    liveUrl: "#",
    githubUrl: "https://github.com/Nandi288/FutureTech-StudentManagement",
    featured: false,
    iconType: "cloud",
  },
  {
    id: "pirana-security",
    title: "Security Management System",
    tagline: "Guard Dispatch & Patrol Verification System",
    description:
      "Replaces paper guard logs with real-time shift scheduling, client site assignments, incident reporting, and QR-verified patrol check-ins.",
    fullDescription:
      "Built for Pirana Guarding to give operations managers live visibility over security personnel across client sites. Digitizes shift rosters, structured incident escalation logs, and on-site QR code patrol scans in an Azure-hosted ASP.NET MVC and SQL Server system.",
    tags: ["C#", "ASP.NET MVC", "SQL Server", "Azure App Services"],
    image: "/images/pirana.png",
    liveUrl: "#",
    githubUrl: "https://github.com/Sfundo03/PiranaSecuritySystem",
    featured: false,
    iconType: "shield",
  },
  {
    id: "memory-match",
    title: "Memory Match Game",
    tagline: "Offline-First Native Android Game",
    description:
      "Challenges players with progressive timed card-matching rounds and persists local leaderboard scores offline on Android devices.",
    fullDescription:
      "Developed natively in Java and XML using Android Studio to deliver smooth, zero-latency gameplay without requiring an internet connection. Implements custom game-state timers, multi-tier board grids, and an embedded SQLite database to store and rank personal best scores.",
    tags: ["Java", "Android Studio", "SQLite", "XML"],
    image: null,
    liveUrl: "#",
    githubUrl: "https://github.com/Nandi288/MemoryMatchGame",
    featured: false,
    iconType: "gamepad",
  },
];