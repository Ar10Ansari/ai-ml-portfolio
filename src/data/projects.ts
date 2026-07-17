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
    name: "Enterprise Multi-Agent AI Research Platform",
    category: "Autonomous Agents / Distributed Systems",
    tools: ["LangGraph", "Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "OpenAI GPT-4o", "Docker"],
    desc: "A decentralized multi-agent system orchestrating autonomous researchers to perform deep literature reviews, code generation, and multi-modal analysis with human-in-the-loop validation.",
    problemStatement: "Traditional academic research and literature reviews are slow, manual, and prone to search gaps, while simple LLM systems suffer from hallucinations and lack self-correction.",
    solutionSummary: "Built an autonomous multi-agent platform using LangGraph DAGs to coordinate specialized research, synthesis, and code execution agents with human-in-the-loop gates.",
    metrics: "Sub-50ms State Synchronization | 94% Task Completion Rate",
    image: "/images/project2.png",
    github: "https://github.com/Ar10Ansari/enterprise-multi-agent-ai-research-platform",
    live: "#",
    engineeringOverview: "Engineered an asynchronous, state-of-the-art multi-agent coordinator that manages complex, multi-step research loops. The platform decouples agent execution from the web server using a Celery task queue, ensuring long-running research jobs do not block HTTP request/response lifecycles. Real-time agent status and step-by-step thoughts are streamed to the frontend via Server-Sent Events (SSE).",
    architectureSummary: "Features a hierarchical agent topology consisting of a Supervisor Agent and specialized worker agents (Search, Synthesizer, Code Exec, Reviewer). Agent state transitions are governed by a LangGraph workflow, using Redis as an transient cache and PostgreSQL for long-term session logs.",
    architectureHighlights: [
      "Decentralized State Machine using LangGraph directed acyclic graphs (DAGs).",
      "Asynchronous Worker Pool managed via Celery and monitored with Flower.",
      "Real-time event streaming using server-sent events (SSE) over HTTP/2.",
      "Semantic Search Router utilizing dense vector embeddings to delegate queries."
    ],
    keyFeatures: [
      "Hierarchical Agent Supervision: Supervisor delegates tasks dynamically based on user prompt.",
      "Human-in-the-Loop (HITL) Gateways: Pause agent execution for manual approval of critical steps.",
      "Self-Correction & Reflection: Internal loop checks code execution errors and auto-refactors code.",
      "Dynamic Tools Binding: Agents automatically select and bind tools (Google Scholar API, Python REPL, Vector Search)."
    ],
    challenges: [
      {
        challenge: "Managing execution state across distributed workers and preventing infinite loops in agent self-reflection cycles.",
        solution: "Implemented a cycle-detector using step counter thresholds and a state recovery router in LangGraph. Distributed session states are serialized to Redis with optimistic locking to prevent race conditions during parallel worker executions."
      },
      {
        challenge: "High latency associated with sequential LLM calls causing API timeouts.",
        solution: "Designed a parallel execution tree for non-dependent tasks using Python's asyncio gather framework and integrated pre-emptive streaming token generation."
      }
    ]
  },
  {
    id: "02",
    name: "Enterprise RAG Knowledge Platform",
    category: "Retrieval-Augmented Generation / Vector Search",
    tools: ["LlamaIndex", "Qdrant", "Elasticsearch", "Python", "FastAPI", "Cohere Rerank", "React", "PostgreSQL"],
    desc: "A secure, high-throughput hybrid RAG engine processing millions of corporate documents with source attribution, hybrid search, and strict authorization filters.",
    problemStatement: "Enterprise document retrieval in high-volume, multi-format settings suffers from context loss, high LLM token costs, and insufficient security authorization filters.",
    solutionSummary: "Developed a layout-aware hybrid RAG pipeline combining dense vector embeddings with sparse search via Reciprocal Rank Fusion, Cohere Rerank filtering, and metadata security routing.",
    metrics: "40% Token Reduction | Sub-150ms Hybrid Retrieval Latency",
    image: "/images/project5.png",
    github: "https://github.com/Ar10Ansari/enterprise-rag-knowledge-platform",
    live: "#",
    engineeringOverview: "Developed an ingestion pipeline featuring OCR and semantic-based document chunking. Standard fixed-sized chunking was replaced with an layout-aware structure that respects document logical sections (headers, lists). The retrieval pipeline merges dense vector embeddings from Qdrant with sparse TF-IDF indexes from Elasticsearch using Reciprocal Rank Fusion (RRF).",
    architectureSummary: "A multi-layered ingestion, indexing, and querying system. Uses Cohere Rerank to filter and rank the top 5 most relevant chunks from 100+ raw retrieved chunks, reducing LLM context length and optimizing prompt token usage.",
    architectureHighlights: [
      "Layout-Aware Semantic Chunking with custom Markdown/PDF parsing engines.",
      "Reciprocal Rank Fusion (RRF) for blending vector and keyword search results.",
      "Sentence-Window Retrieval retrieving narrow chunks with wider context windows.",
      "Role-Based Access Control (RBAC) metadata filters integrated directly into Qdrant queries."
    ],
    keyFeatures: [
      "Dense-Sparse Hybrid Retrieval: Balances keyword matching with semantic understanding.",
      "Automatic Source Attribution: Every assertion generated by the LLM is cited with document IDs and page ranges.",
      "Query Expansion & Rewriting: Automatically translates ambiguous search terms into multiple search vectors.",
      "Metadata-Driven Partitioning: Restricts information boundaries per user authorization level."
    ],
    challenges: [
      {
        challenge: "Loss of context and 'lost in the middle' phenomena in LLM generations when injecting broad context files.",
        solution: "Integrated a Cross-Encoder Cohere Rerank engine that scores semantic relevance, allowing the system to pass only top-scored contextual elements, cutting context window size and cost."
      },
      {
        challenge: "Slow indexing times for large PDF and DOCX uploads containing graphical structures.",
        solution: "Built a distributed ingestion pipeline using multiprocessing and Celery workers, parsing documents in parallel and batch-uploading vector payloads to Qdrant."
      }
    ]
  },
  {
    id: "03",
    name: "Enterprise AI Medical Diagnosis System",
    category: "Computer Vision / Deep Learning / Medical AI",
    tools: ["PyTorch", "Vision Transformers (ViT)", "Triton Inference Server", "OpenCV", "Grad-CAM", "FastAPI", "Docker", "Ray"],
    desc: "An FDA-aligned computer vision platform for real-time pathology classification and anomaly localization on MRI, CT, and X-ray scans with visual explainability maps.",
    problemStatement: "Clinical diagnostic pipelines face high inference latencies and lack interpretability in machine learning pathology classifications, hindering radiologist trust.",
    solutionSummary: "Engineered a computer vision classification system utilizing ResNet/ViT ensembles deployed on Triton Inference Server with dynamic batching and Grad-CAM saliency heatmaps for model transparency.",
    metrics: "98.2% ROC-AUC | 34ms Model Inference Response Time",
    image: "/images/project1.png",
    github: "https://github.com/Ar10Ansari/enterprise-ai-medical-diagnosis-system",
    live: "#",
    engineeringOverview: "Built a medical imaging classifier leveraging an ensemble of ResNet-50 and Vision Transformers (ViT) trained on DICOM format assets. Deployed via Triton Inference Server to manage GPU allocations dynamically. Integrates Grad-CAM visual heatmaps directly on the frontend to display model attention, resolving black-box AI clinical limitations.",
    architectureSummary: "Features an image preprocessing gateway (normalizing contrast/histogram equalization), Triton inference server routing with dynamic model execution batching, and a high-fidelity Grad-CAM heatmap overlay renderer.",
    architectureHighlights: [
      "Triton Inference Server Deployment with dynamic batching and model execution concurrency.",
      "Explainable AI pipeline extracting Grad-CAM activations from final convolutional layers.",
      "DICOM Metadata Parser extracting patient diagnostic metadata for tabular fusion.",
      "Model compilation using NVIDIA TensorRT for accelerated floating-point execution."
    ],
    keyFeatures: [
      "Pathology Classification: Detects anomalies in X-ray, MRI, and CT scans with clinical accuracy metrics.",
      "Saliency Heatmaps: Overlays interactive visual highlight layers on images mapping model attention zones.",
      "DICOM Compliance: Direct ingestion and processing of standard medical imaging file types.",
      "Tabular-Visual Fusion: Combines scan images with patient age, history, and metrics for ensemble predictions."
    ],
    challenges: [
      {
        challenge: "High inference latency (>250ms) on large medical scans limiting real-time usage during live operations.",
        solution: "Converted models to TensorRT fp16 engines and deployed them on Triton Inference Server, enabling dynamic batching and hardware-accelerated memory sharing. Latency dropped to 34ms."
      },
      {
        challenge: "Explainability of medical predictions to build radiologist trust and meet diagnostic compliance.",
        solution: "Engineered a custom Grad-CAM layer that hooks into the model's forward/backward passes on PyTorch, rendering the localized attention map as a high-contrast canvas overlay."
      }
    ]
  }
];
