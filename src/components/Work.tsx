import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useState, useEffect } from "react";
import { projectsData, ProjectData } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const generateFlowDiagram = () => {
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
      return Math.max(0, workFlex.scrollWidth - workFlex.getBoundingClientRect().width);
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      if (getTranslateX() <= 0) {
        return () => {};
      }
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

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        document.body.style.overflow = "";
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <div className={`work-section ${projectsData.length === 1 ? "work-section-single" : ""}`} id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <div className={`work-flex ${projectsData.length === 1 ? "work-flex-single" : ""}`}>
          {projectsData.map((project) => (
            <div className="work-box premium-box" key={project.id}>
              <div className="work-info">
                <div className="work-eyebrow">
                  <span className="work-index">{project.id}</span>
                  <span className="work-eyebrow-sep">/</span>
                  <span className="work-category">{project.category}</span>
                </div>

                <h4 className="work-heading">{project.name}</h4>

                <p className="work-desc">
                  Pan-India shared-living marketplace across six cities with verified listings, itemized monthly costs, and deterministic 7-dimension flatmate matching.
                </p>

                <div className="work-stats">
                  <div className="work-stat">
                    <span className="work-stat-val">6 Cities</span>
                    <span className="work-stat-lbl">Live Product</span>
                  </div>
                  <div className="work-stat">
                    <span className="work-stat-val">34 Models</span>
                    <span className="work-stat-lbl">PostgreSQL Schema</span>
                  </div>
                  <div className="work-stat">
                    <span className="work-stat-val">7-Factor</span>
                    <span className="work-stat-lbl">Matching Engine</span>
                  </div>
                </div>

                <div className="work-tech-stack">
                  {project.tools.slice(0, 5).map((tool, i) => (
                    <span key={i} className="tech-badge">{tool}</span>
                  ))}
                  {project.tools.length > 5 && (
                    <span className="tech-badge tech-badge-more">+{project.tools.length - 5}</span>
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
                  {project.live && project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                      data-cursor="pointer"
                    >
                      Live Product
                    </a>
                  )}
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
        <div
          className="project-modal-overlay"
          onClick={closeDetails}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeDetails} aria-label="Close modal">&times;</button>
            
            <div className="modal-header">
              <span className="modal-category">{selectedProject.category}</span>
              <h2 id="modal-project-title">{selectedProject.name}</h2>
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
                  {selectedProject.live && selectedProject.live !== "#" && (
                    <a href={selectedProject.live} target="_blank" rel="noreferrer" className="btn-primary" style={{ display: "block" }}>Live Product</a>
                  )}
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
                        {generateFlowDiagram()}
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
