export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectData {
  id: string;
  name: string;
  category: string;
  tools: string[];
  desc: string;
  problemStatement: string;
  solutionSummary: string;
  metrics: string;
  image: string;
  github: string;
  live: string;
  engineeringOverview: string;
  architectureSummary: string;
  architectureHighlights: string[];
  keyFeatures: string[];
  challenges: ProjectChallenge[];
}

export const projectsData: ProjectData[] = [
  {
    id: "01",
    name: "Aashvo — Shared Living & Flatmate Marketplace",
    category: "Full-Stack Developer | Live Product",
    tools: [
      "React 18",
      "TypeScript",
      "NestJS 11",
      "Node.js",
      "PostgreSQL 16",
      "Supabase",
      "Prisma ORM",
      "Tailwind CSS",
      "Cloudflare R2",
      "AWS S3",
      "Vercel",
      "Render"
    ],
    desc: "A live pan-India shared-living marketplace connecting people searching for shared accommodation, flatmates, family stays, and direct-owner rental properties across six major cities with itemized monthly costs and zero brokerage fees.",
    problemStatement: "Finding suitable shared accommodation and compatible flatmates in urban centers involves fragmented listings, unclear monthly costs, and steep brokerage friction.",
    solutionSummary: "Designed and built a live marketplace platform featuring verified listings, itemized monthly expenses, deterministic 7-dimension flatmate matching, and digital tenancy workflows.",
    metrics: "Live Product (6 Cities) | 34 Prisma Models | 7-Dimension Matching",
    image: "/images/aashvo-homepage.png",
    github: "https://github.com/Ar10Ansari/aashvo",
    live: "https://aashvo.vercel.app",
    engineeringOverview: "Engineered a decoupled full-stack system. The frontend is a React 18 single-page application with TypeScript, Vite, and Tailwind CSS using a typed API client and token refresh. The backend is an independent NestJS 11 modular-monolith REST API on Node.js 22 under /api/v1 with domain modules for auth, listings, connect matching, rental agreements, inspections, disputes, and reviews. Inputs are validated with class-validator and Zod; requests are protected with Helmet and rate limiting.",
    architectureSummary: "PostgreSQL 16 on Supabase (Mumbai region), managed with Prisma ORM. A 34-model schema covers users, listings, flatmate matches, tenancy agreements, rent payments, inspections, reviews, disputes, and audit logs with CHECK constraints, GIN indexes, and row-level security policies. Public listing photos go to Cloudflare R2; rental agreements and KYC documents go to a private, encrypted AWS S3 vault. Frontend is hosted on Vercel; NestJS API is deployed on Render (Singapore) with GitHub Actions CI.",
    architectureHighlights: [
      "NestJS 11 Modular Monolith with domain-based modules under /api/v1.",
      "Google OAuth & Email/Password auth: RS256-signed JWTs with pinned algorithm, 15-min expiry, rotating refresh tokens, and Argon2id hashing.",
      "Connect matching engine: Deterministic scoring across 7 weighted dimensions with plain-English explanation per match.",
      "Dual Cloud Storage: Cloudflare R2 for public photos + private encrypted AWS S3 for KYC/agreements."
    ],
    keyFeatures: [
      "Pan-India Marketplace: Flatmates, family stays, and direct-owner flats across six major cities.",
      "Zero Brokerage & Itemized Costs: Complete transparency into rent, maintenance, and deposit breakdowns.",
      "Deterministic 7-Dimension Matching: Evaluates budget, location, lifestyle, food, sleep, move-in, and interests.",
      "Mutual-Match Communication: Messaging unlocks only after a mutual match is confirmed."
    ],
    challenges: [
      {
        challenge: "Authentication architecture and token management preventing signature confusion vulnerabilities.",
        solution: "Implemented RS256-signed JWT access tokens with a pinned algorithm (blocking alg:none and HS256 confusion), 15-minute expiry, and rotating refresh tokens, alongside Argon2id password hashing."
      },
      {
        challenge: "Maintaining strict relational integrity and security across complex tenancy and matching workflows.",
        solution: "Structured a 34-model Prisma schema on PostgreSQL 16 (Supabase) with CHECK constraints, GIN indexes for fast full-text search, and row-level security policies."
      }
    ]
  }
];
