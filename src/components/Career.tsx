import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Developer</h4>
                <h5>Aashvo — Shared Living & Flatmate Marketplace</h5>
              </div>
              <h3>Live Product</h3>
            </div>
            <p>
              Built and launched a live pan-India shared-living marketplace across six cities using React, TypeScript, NestJS, PostgreSQL (Supabase/Prisma), RS256 JWT auth, and a 7-dimension matching engine.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance AI Image Generation Specialist</h4>
                <h5>Self-employed • Remote</h5>
              </div>
              <h3>Nov 2024 – Present</h3>
            </div>
            <p>
              Producing AI-generated e-commerce product visuals for Meesho and Flipkart sellers through generative image models and iterative prompt engineering.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Science — Computer Science</h4>
                <h5>Savitribai Phule Pune University</h5>
              </div>
              <h3>Oct 2020 – Oct 2024</h3>
            </div>
            <p>
              Computer Science degree focused on algorithms, software engineering, databases, and core systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Secondary — Science, Class XII</h4>
                <h5>Seth M. R. Jaipuria School</h5>
              </div>
              <h3>Apr 2018 – Mar 2020</h3>
            </div>
            <p>
              Science stream (Lucknow, India) covering Mathematics, Physics, Chemistry, and Computer Science.
            </p>
          </div>
        </div>

        {/* Certifications Section */}
        <h2 style={{ marginTop: "120px" }}>
          Certifications <span>&</span>
          <br /> Credentials
        </h2>
        <div className="career-info" style={{ marginTop: "50px" }}>
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science with Generative AI</h4>
                <h5>PW Skills</h5>
              </div>
              <h3>Aug 2025 – Jul 2026</h3>
            </div>
            <p>
              Applied training in data science, deep learning, LLMs, prompt engineering, and retrieval-augmented generation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Generative AI for All</h4>
                <h5>Certification</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Foundational credential in transformer architectures, prompt design, and applied generative AI workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
