import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am an AI & Machine Learning Engineer passionate about building high-performance, intelligent systems and deploying scalable enterprise solutions. I specialize in designing autonomous multi-agent orchestration frameworks, hybrid retrieval-augmented generation (RAG) platforms, and state-of-the-art computer vision diagnosis systems. With a strong academic background in Computer Science and Data Science, I bridge the gap between complex research and production-ready software systems.
        </p>
        <div className="about-actions-container">
          <div className="about-role-badge">
            <span className="badge-pulse"></span>
            Open to AI/ML Engineering & Research Roles
          </div>
          <a
            href="/abdul_rehman_ansari_resume.pdf"
            download="Abdul_Rehman_Ansari_Resume.pdf"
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
