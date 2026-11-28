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
                <h4>Freelance AI Image Generation Specialist</h4>
                <h5>Self-employed • E-commerce sellers on Meesho & Flipkart • Remote</h5>
              </div>
              <h3>Nov 2024 – Present</h3>
            </div>
            <p>
              Produced AI-generated product imagery for Meesho and Flipkart sellers using generative image models and prompt engineering. Iteratively refined image styles and outputs to meet product presentation and marketplace requirements.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Developer (Aashvo)</h4>
                <h5>Live Marketplace Product</h5>
              </div>
              <h3>2024 – 2025</h3>
            </div>
            <p>
              Designed and developed a Pan-India shared-living marketplace with React, TypeScript, NestJS, PostgreSQL, Supabase, and Prisma. Implemented RS256 JWT auth with algorithm pinning, a 34-model schema, and a 7-dimension matching engine.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Science in Computer Science</h4>
                <h5>Savitribai Phule Pune University • Pune, India</h5>
              </div>
              <h3>Oct 2020 – Oct 2024</h3>
            </div>
            <p>
              Graduated with a Bachelor of Science (B.S.) in Computer Science, building foundational expertise in algorithm design, object-oriented software engineering, database management, and computer systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Secondary – Science (Class XII)</h4>
                <h5>Seth M. R. Jaipuria School • Lucknow, India</h5>
              </div>
              <h3>Apr 2018 – Mar 2020</h3>
            </div>
            <p>
              Completed Class XII Senior Secondary Certificate in the Science Stream focusing on Mathematics, Physics, Chemistry, and Computer Science.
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
              Comprehensive training covering machine learning foundations, deep learning, LLMs, prompt engineering, retrieval-augmented generation, and generative AI systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Generative AI for All</h4>
                <h5>Industry Credential</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Foundational credential validating core concepts of Generative AI, transformer architectures, prompt design, and practical application workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Science in Computer Science</h4>
                <h5>Savitribai Phule Pune University</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Accredited university degree establishing formal computational theory, relational database design, and software engineering qualifications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
