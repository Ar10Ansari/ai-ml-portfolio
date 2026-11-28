import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I'm a Computer Science graduate focused on building AI-powered applications and full-stack products. My work combines Generative AI, LLM integrations, backend development, modern frontend technologies, and database architecture. I've been developing practical applications using tools and frameworks such as LangChain, LangGraph, React, TypeScript, NestJS, PostgreSQL, and Supabase. My focus is on turning AI capabilities into useful applications—not just experimenting with models, but building the systems, APIs, interfaces, and infrastructure that make them usable.
        </p>
        <div className="about-actions-container">
          <div className="about-role-badge">
            <span className="badge-pulse"></span>
            Open to AI Engineering Opportunities
          </div>
          <a
            href="/abdul_rehman_ansari_resume.pdf"
            download="Abdul_Rehman_Ansari_AI_Engineer.pdf"
            className="about-resume-btn"
            target="_blank"
            rel="noreferrer"
            data-cursor="pointer"
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
