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
                <h4>AI/ML Engineer (Contract)</h4>
                <h5>Freelance & Research Collaborations</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Architected Enterprise Multi-Agent Research platforms using LangGraph, Celery, and FastAPI. Optimised reciprocal rank fusion (RRF) queries in LlamaIndex & Qdrant, yielding a 40% LLM token reduction. Deployed PyTorch ViT/ResNet models on Triton Inference Server.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science Collaborator</h4>
                <h5>Sunday Bricks & Independent Projects</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Designed custom web scrapers, automated analytical pipelines, and built customer segmentation models. Designed databases and dashboard analytics for event management reporting.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Sc. in Computer Science</h4>
                <h5>Savitribai Phule Pune University</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Graduated with a strong foundation in algorithm design, object-oriented programming, database management, and machine learning fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Secondary – Science</h4>
                <h5>Seth M. R. Jaipuria School Lucknow</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Completed senior secondary education focusing on mathematics, physics, and computer science.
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
                <h4>Deep Learning Specialization</h4>
                <h5>DeepLearning.AI</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Comprehensive 5-course certification covering neural networks, deep learning tuning, structuring ML projects, convolutional networks (CNNs), and sequential models (RNNs, LSTMs, Transformers).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>TensorFlow Developer</h4>
                <h5>Google / Coursera</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Hands-on validation of TensorFlow foundations, computer vision (CNNs), natural language processing (NLP), and time-series forecasting.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Generative AI with LLMs</h4>
                <h5>DeepLearning.AI & AWS</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Deep dive into LLM lifecycle, fine-tuning techniques (PEFT/LoRA), reinforcement learning from human feedback (RLHF), and agent-driven architectures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
