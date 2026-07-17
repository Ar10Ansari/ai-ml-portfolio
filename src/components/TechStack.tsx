import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/TechStack.css";

gsap.registerPlugin(ScrollTrigger);

const skillGroups = [
  {
    category: "Artificial Intelligence & ML",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "LLMs",
      "RAG",
      "LangGraph",
      "PyTorch",
      "TensorFlow"
    ]
  },
  {
    category: "Backend & Data Engineering",
    skills: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQL",
      "Docker",
      "AWS",
      "Power BI"
    ]
  },
  {
    category: "Languages & Tooling",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Git",
      "GitHub",
      "CI/CD"
    ]
  }
];

const TechStack = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll(".skill-group-card");
      
      const anim = gsap.fromTo(
        cards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );

      return () => {
        anim.scrollTrigger?.kill();
        anim.kill();
      };
    }
  }, []);

  return (
    <div className="techstack-v2" id="skills" ref={containerRef}>
      <div className="techstack-header-v2">
        <h2>Technical <span>Capabilities</span></h2>
        <p className="techstack-subtitle-v2">
          Professional grouping of tools and engineering methodologies
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, idx) => (
          <div key={idx} className="skill-group-card">
            <h3>{group.category}</h3>
            <div className="skills-list">
              {group.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-badge-wrapper">
                  <span className="skill-badge">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
