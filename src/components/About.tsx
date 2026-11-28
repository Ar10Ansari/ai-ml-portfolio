import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I'm a CS grad building AI-powered products and real-world applications. Currently working on Aashvo and exploring Generative AI, LLMs, and new ways to build smarter software.
          <br />
          <br />
          I like turning ideas into things that actually work.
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
