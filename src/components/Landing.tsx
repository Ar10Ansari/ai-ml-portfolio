import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              ABDUL REHMAN
              <br />
              <span>ANSARI</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Building Intelligent Applications with AI.</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Generative AI</div>
              <div className="landing-h2-2">LLM Systems</div>
            </h2>
            <h2>
              <div className="landing-h2-info">AI Engineer</div>
              <div className="landing-h2-info-1">Full-Stack</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
