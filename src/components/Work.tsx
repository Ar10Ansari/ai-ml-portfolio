import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useState } from "react";
import { projectsData, ProjectData } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const generateFlowDiagram = (id: string) => {
  if (id === "01") {
    return `[React 18 SPA] ──(Typed API Client + Token Refresh)──> [/api/v1 NestJS REST Monolith]
                                                              │
                    ┌─────────────────┬───────────────────────┼───────────────────────┐
                    ▼                 ▼                       ▼                       ▼
           [Auth: RS256 JWT]  [Connect Matching Engine]  [Tenancy & Disputes]   [Listings & Media]
                    │                 │                       │                       │
                    └─────────────────┴───────────────────────┼───────────────────────┘
                                                              ▼
                                            [Prisma ORM (34 Relational Models)]
                                                              │
                                     ┌────────────────────────┴────────────────────────┐
                                     ▼                                                 ▼
                [PostgreSQL 16 (Supabase Mumbai)]                     [Tiered Object Vaults]
                ├─ GIN Indexes (Fast Full-Text)                       ├─ Cloudflare R2 (Public Photos)
                ├─ CHECK Constraints & RLS Policies                   └─ Encrypted AWS S3 (KYC & Agreements)`;
  } else if (id === "02") {
    return `[Historical Text Corpus] ──> [Recursive Character Chunker (200-char overlap)]
                                                        │
                                                        ▼
                                  [HuggingFace all-MiniLM-L6-v2 Embeddings]
                                                        │
                                                        ▼
                                          [ChromaDB Vector Store (Local)]
                                                        │
[User Query] ──(Dense Similarity Search)────────────────┘
                                                        │
                                                        ▼
                                         [Top-K Context Passages Retrieved]
                                                        │
                                                        ▼
                           [Strict Grounding Prompt Template (Anti-Hallucination)]
                                                        │
                                                        ▼
                                       [Ollama Mistral 7B (Local Inference)]
                                                        │
                                                        ▼
                                  [Grounded Answer with Source Document Passages]`;
  } else {
    return `[Natural Language Vibe Input] ──> [OpenAI Text Embeddings] ──> [Dense Query Vector]
                                                                           │
                                                                           ▼
[Product Catalog Metadata] ──> [Multi-Attribute Fusion] ──> [Embeddings] ──> [Cosine Similarity Matrix]
                                                                           │
                                                                           ▼
                                                           [Rank-Ordered Recommendation List]
                                                                           │
                                                                           ▼
                                                        [Benchmark Evaluation & Reflection Log]`;
  }
};

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "challenges">("overview");

  useGSAP(() => {
    // Kill any existing trigger with this ID to prevent nested pin-spacers
    const existingTrigger = ScrollTrigger.getById("work");
    if (existingTrigger) {
      existingTrigger.kill(true);
    }

    function getTranslateX() {
      const workFlex = document.querySelector(".work-flex") as HTMLElement;
      if (!workFlex) return 0;
      return workFlex.scrollWidth - workFlex.getBoundingClientRect().width;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`, // Functional end for dynamic recalculation
          scrub: true,
          pin: true,
          id: "work",
          invalidateOnRefresh: true,
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(), // Functional x for dynamic translation
        ease: "none",
      });

      return () => {
        timeline.kill();
        const trigger = ScrollTrigger.getById("work");
        if (trigger) {
          trigger.kill(true);
        }
      };
    });

    // Refresh ScrollTrigger when everything is loaded
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", handleLoad);

    // Also run a timer refresh as a fallback for React mounts
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1500);

    // Clean up
    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(timer);
      mm.revert();
    };
  }, []);

  const openDetails = (project: ProjectData) => {
    setSelectedProject(project);
    setActiveTab("overview");
    document.body.style.overflow = "hidden"; // Prevent scrolling when modal is open
  };

  const closeDetails = () => {
    setSelectedProject(null);
    document.body.style.overflow = ""; // Re-enable scrolling
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projectsData.map((project) => (
            <div className="work-box premium-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3 className="project-number">{project.id}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p className="work-category">{project.category}</p>
                  </div>
                </div>
                
                <div className="project-highlight-section">
                  <div className="highlight-label">Problem Statement:</div>
                  <p className="project-statement-text">{project.problemStatement}</p>
                </div>

                <div className="project-highlight-section">
                  <div className="highlight-label">Solution Summary:</div>
                  <p className="project-statement-text">{project.solutionSummary}</p>
                </div>

                <div className="project-highlight-section">
                  <div className="highlight-label">Architecture Highlights:</div>
                  <ul className="project-card-list">
                    {project.architectureHighlights.slice(0, 2).map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="work-metrics-badge">🎯 {project.metrics}</div>

                <div className="work-tech-stack">
                  {project.tools.slice(0, 6).map((tool, i) => (
                    <span key={i} className="tech-badge">{tool}</span>
                  ))}
                  {project.tools.length > 6 && (
                    <span className="tech-badge" style={{ opacity: 0.7 }}>+{project.tools.length - 6} more</span>
                  )}
                </div>

                <div className="work-links">
                  <button 
                    onClick={() => openDetails(project)} 
                    className="btn-primary" 
                    data-cursor="pointer"
                  >
                    View Details
                  </button>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="btn-secondary"
                    data-cursor="pointer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.live !== "#" ? project.live : undefined} />
            </div>
          ))}
        </div>
      </div>

      {/* Engineering Specifications Modal */}
      {selectedProject && (
        <div className="project-modal-overlay" onClick={closeDetails}>
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeDetails} aria-label="Close modal">&times;</button>
            
            <div className="modal-header">
              <span className="modal-category">{selectedProject.category}</span>
              <h2>{selectedProject.name}</h2>
              <div className="modal-metrics">🎯 {selectedProject.metrics}</div>
            </div>
            
            <div className="modal-body">
              <div className="modal-sidebar">
                <div className="modal-section-title">Technology Stack</div>
                <div className="modal-tech-stack">
                  {selectedProject.tools.map((tool, i) => (
                    <span key={i} className="tech-badge">{tool}</span>
                  ))}
                </div>
                
                <div className="modal-section-title" style={{ marginTop: "30px" }}>Links</div>
                <div className="modal-links">
                  <a href={selectedProject.github} target="_blank" rel="noreferrer" className="btn-secondary" style={{ display: "block" }}>GitHub Repository</a>
                </div>
              </div>
              
              <div className="modal-main-content">
                <div className="modal-tabs">
                  <button 
                    className={`tab-btn ${activeTab === "overview" ? "active" : ""}`} 
                    onClick={() => setActiveTab("overview")}
                  >
                    Engineering Overview
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === "architecture" ? "active" : ""}`} 
                    onClick={() => setActiveTab("architecture")}
                  >
                    System Architecture
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === "challenges" ? "active" : ""}`} 
                    onClick={() => setActiveTab("challenges")}
                  >
                    Challenges & Solutions
                  </button>
                </div>
                
                <div className="tab-content">
                  {activeTab === "overview" && (
                    <div>
                      <h3>Professional Description</h3>
                      <p>{selectedProject.desc}</p>
                      <h3 style={{ marginTop: "20px" }}>Engineering Overview</h3>
                      <p>{selectedProject.engineeringOverview}</p>
                      <h3 style={{ marginTop: "20px" }}>Key Features</h3>
                      <ul className="modal-list">
                        {selectedProject.keyFeatures.map((feat, i) => (
                          <li key={i}>{feat}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {activeTab === "architecture" && (
                    <div>
                      <h3>Architecture Summary</h3>
                      <p>{selectedProject.architectureSummary}</p>
                      <h3 style={{ marginTop: "20px" }}>Architecture Highlights</h3>
                      <ul className="modal-list">
                        {selectedProject.architectureHighlights.map((high, i) => (
                          <li key={i}>{high}</li>
                        ))}
                      </ul>
                      <h3 style={{ marginTop: "20px" }}>System Flow Diagram</h3>
                      <pre className="architecture-diagram">
                        {generateFlowDiagram(selectedProject.id)}
                      </pre>
                    </div>
                  )}
                  
                  {activeTab === "challenges" && (
                    <div>
                      <h3>Engineering Challenges & Solutions</h3>
                      {selectedProject.challenges.map((item, i) => (
                        <div key={i} className="challenge-item">
                          <div className="challenge-title">⚠️ Challenge {i + 1}: {item.challenge}</div>
                          <div className="solution-title">✅ Solution Implemented:</div>
                          <p className="solution-desc">{item.solution}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Work;
