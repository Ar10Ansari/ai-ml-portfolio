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
    name: "Aashvo: Shared Living & Flatmate Marketplace",
    category: "Full-Stack Web Application / Live Product",
    tools: ["React 18", "TypeScript", "NestJS 11", "PostgreSQL 16", "Supabase", "Prisma ORM", "Tailwind CSS", "Cloudflare R2", "AWS S3", "Render", "Vercel"],
    desc: "A live Pan-India marketplace connecting users searching for verified flatmates, family stays, and direct-owner flats across six major cities with zero brokerage fees.",
    problemStatement: "Finding suitable shared accommodation and compatible flatmates in urban centers involves fragmented listings, unclear monthly costs, and steep brokerage friction.",
    solutionSummary: "Designed and built a live marketplace platform featuring verified listings, itemized monthly expenses, deterministic compatibility matching, and secure digital tenancy agreements.",
    metrics: "Live Product in 6 Cities | 34 Prisma Models | Deterministic Matching",
    image: "/images/project2.png",
    github: "https://github.com/Ar10Ansari/aashvo",
    live: "https://aashvo.vercel.app",
    engineeringOverview: "Engineered a production-grade decoupled system. The frontend is a React 18 single-page application with TypeScript, Vite, and Tailwind CSS using a typed API client and automatic token refreshing. The backend is an independent NestJS 11 modular monolith on Node.js 22 with domain modules for auth, listings, connect matching, rental agreements, inspections, disputes, and reviews. Validated with class-validator and Zod; hardened with Helmet and rate limiting.",
    architectureSummary: "Features a 34-model Prisma schema on PostgreSQL 16 (Supabase Mumbai) with CHECK constraints, GIN indexes, and row-level security. Public media is distributed through Cloudflare R2, while KYC documents and rental agreements reside in an encrypted private AWS S3 vault. Frontend is hosted on Vercel; NestJS API is deployed on Render (Singapore) with GitHub Actions CI.",
    architectureHighlights: [
      "NestJS 11 Modular Monolith with domain-based modules under /api/v1.",
      "RS256-signed JWT access tokens with pinned algorithm, 15-min expiry, rotating refresh tokens, and Argon2id.",
      "Connect matching engine: Deterministic scoring across 7 weighted dimensions with plain-English explanation.",
      "Dual Cloud Storage: Cloudflare R2 for public photos + private encrypted AWS S3 for KYC/agreements."
    ],
    keyFeatures: [
      "Pan-India Marketplace: Covers flatmates, family stays, and entire direct-owner flats across 6 major cities.",
      "Zero Brokerage & Itemized Costs: Complete transparency into rent, maintenance, and deposit breakdowns.",
      "Deterministic Matching: Evaluates budget, location, lifestyle, food, sleep, move-in, and interests.",
      "Mutual-Match Communication: Messaging unlocks only after a mutual match is confirmed."
    ],
    challenges: [
      {
        challenge: "Authentication architecture and token management preventing signature confusion vulnerabilities.",
        solution: "Implemented RS256-signed JWT access tokens with explicit algorithm pinning in NestJS passport strategies (blocking alg:none and HS256 confusion), 15-minute expiry, and rotating refresh tokens with Argon2id password hashing."
      },
      {
        challenge: "Maintaining strict relational integrity and security across complex tenancy and matching workflows.",
        solution: "Structured a 34-model Prisma schema on PostgreSQL 16 (Supabase) with custom CHECK constraints, GIN indexes for fast full-text search, and Supabase Row-Level Security (RLS) policies."
      }
    ]
  },
  {
    id: "02",
    name: "AmbedkarGPT — RAG Question-Answering System",
    category: "Retrieval-Augmented Generation / LangChain",
    tools: ["Python", "LangChain", "ChromaDB", "HuggingFace MiniLM", "Ollama", "Mistral 7B"],
    desc: "A functional Retrieval-Augmented Generation (RAG) Question-Answering platform grounded in historical text corpora using LangChain, ChromaDB, and local LLM inference.",
    problemStatement: "Standard LLMs suffer from hallucinations and lack domain-specific grounded citations when queried on extensive document corpora.",
    solutionSummary: "Built a functional RAG pipeline using LangChain to chunk and vectorize text corpora with HuggingFace MiniLM into ChromaDB, with grounded local inference via Ollama Mistral 7B.",
    metrics: "100% Local Inference | Grounded Citations | Zero API Cost",
    image: "/images/project5.png",
    github: "https://github.com/Ar10Ansari/AmbedkarGPT-Intern-Task",
    live: "https://github.com/Ar10Ansari/AmbedkarGPT-Intern-Task",
    engineeringOverview: "Constructed an end-to-end question answering pipeline using LangChain. Document text is ingested and split using recursive character chunking with strategic overlapping to preserve contextual continuity. Embeddings are generated using HuggingFace's all-MiniLM-L6-v2 model and stored in a persistent ChromaDB vector store. Query retrieval uses similarity scoring to fetch top-k passages, feeding a structured prompt template into a locally hosted Ollama Mistral 7B instance.",
    architectureSummary: "Decoupled ingestion and query pipeline. The vector store functions as a local persistent knowledge base, enabling completely private, offline, cost-effective inference without leaking data to external cloud providers.",
    architectureHighlights: [
      "LangChain RAG pipeline with custom prompt templates enforcing context grounding.",
      "ChromaDB persistent vector storage for rapid similarity lookups.",
      "HuggingFace all-MiniLM-L6-v2 embedding pipeline for compact 384-dimensional dense vectors.",
      "Local Mistral 7B inference via Ollama, eliminating operational API fees."
    ],
    keyFeatures: [
      "Context-Grounded QA: LLM answers are strictly restricted to verified document excerpts.",
      "Local & Private Execution: Runs completely on local hardware without sending queries to third parties.",
      "Semantic Passage Retrieval: Accurately identifies relevant textual paragraphs despite keyword variations.",
      "Extensible Knowledge Corpus: Easily ingests additional speeches, articles, or transcripts."
    ],
    challenges: [
      {
        challenge: "Managing context chunk boundary fragmentation where semantic answers span across adjacent splits.",
        solution: "Configured recursive character chunking with a 200-character sliding overlap and tuned chunk size to maintain semantic completeness across paragraph breaks."
      },
      {
        challenge: "Preventing out-of-context hallucinations from the generative model when queries fall outside the corpus.",
        solution: "Engineered strict system instructions with negative constraints instructing Mistral 7B to explicitly decline answering when sufficient context is absent from retrieved documents."
      }
    ]
  },
  {
    id: "03",
    name: "Vibe Matcher — AI Semantic Recommendation Engine",
    category: "Semantic Vector Search / Embeddings",
    tools: ["Python", "OpenAI Embeddings", "Vector Similarity", "Cosine Similarity", "Scikit-learn", "Pandas"],
    desc: "An AI-powered product recommendation system that maps abstract user style 'vibes' to catalog products using OpenAI embeddings and cosine similarity search.",
    problemStatement: "Traditional e-commerce keyword searches fail when users search with abstract aesthetic descriptions instead of concrete product names.",
    solutionSummary: "Built a semantic vector matching engine that projects natural language vibes and product metadata into high-dimensional embedding space, calculating cosine distance for aesthetic ranking.",
    metrics: "Semantic Intent Matching | Vector Similarity Search",
    image: "/images/project1.png",
    github: "https://github.com/Ar10Ansari/vibe-matcher",
    live: "https://github.com/Ar10Ansari/vibe-matcher",
    engineeringOverview: "Designed and implemented an AI fashion recommendation engine. The system transforms catalog attributes (colors, silhouettes, fabrics, occasions) into composite text representations, encodes them into high-dimensional vector embeddings via OpenAI models, and executes cosine similarity searches against user query vectors. Includes rigorous evaluation metrics and qualitative reflection logs.",
    architectureSummary: "Pipeline structured around vector embedding ingestion, similarity ranking, threshold filtering, and comparative evaluation against baseline keyword search methods.",
    architectureHighlights: [
      "High-dimensional vector embedding generation from multi-attribute catalog metadata.",
      "Cosine similarity matrix computation for instant rank-ordered nearest neighbors.",
      "Evaluation framework assessing relevance scores across subjective test queries.",
      "Reflective analysis comparing dense semantic retrieval against sparse lexical matching."
    ],
    keyFeatures: [
      "Abstract Vibe Search: Translates non-technical descriptive moods into concrete catalog recommendations.",
      "Similarity Scoring: Outputs normalized similarity confidence percentages for each candidate item.",
      "Multi-Attribute Fusion: Blends visual aesthetic tags, item categories, and style cues.",
      "Benchmark Comparison: Demonstrates superior recall on subjective queries compared to exact-match filtering."
    ],
    challenges: [
      {
        challenge: "Embedding drift where strong dominant keywords overwhelm subtle stylistic adjectives.",
        solution: "Crafted prompt-engineered catalog descriptors emphasizing mood and atmosphere prior to vectorization, giving equal weight to aesthetic attributes."
      },
      {
        challenge: "Establishing evaluation criteria for subjective style matching where no ground-truth binary labels exist.",
        solution: "Developed a rubric-based test suite with multi-tiered relevance scoring to quantitatively assess embedding precision across query categories."
      }
    ]
  }
];
