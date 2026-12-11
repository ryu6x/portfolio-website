import { Link } from "react-router-dom";
import { config } from "../config";
import "./styles/CallToAction.css";

const CallToAction = () => {
  return (
    <section className="cta-section section-container">
      <div className="cta-card">
        <div className="cta-copy">
          <span className="cta-eyebrow">Let&apos;s Collaborate</span>
          <h2>Have an idea? Let&apos;s build it.</h2>
          <p>
            Open to AI/ML projects, full-stack web builds, and creative tech experiments.
          </p>
        </div>
        <div className="cta-buttons">
          <Link to="/play" className="cta-btn cta-btn-play" data-cursor="disable">
            Play With Me →
          </Link>

          <a
            href={config.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn-hire"
            data-cursor="disable"
          >
            Hire Me →
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
