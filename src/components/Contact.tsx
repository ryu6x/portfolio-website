import {
  MdArrowOutward,
  MdArrowUpward,
  MdCopyright,
  MdEmail,
  MdLocationOn,
} from "react-icons/md";
import "./styles/Contact.css";
import { config } from "../config";
import { lenis } from "./Navbar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const socialLinks = [
    { label: "GitHub", href: config.contact.github },
    { label: "LinkedIn", href: config.contact.linkedin },
    { label: "Twitter / X", href: config.contact.twitter },
    { label: "Facebook", href: config.contact.facebook },
    { label: "Instagram", href: config.contact.instagram },
  ];

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const contactTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 88%",
        end: "bottom center",
        toggleActions: "play none none none",
      },
    });

    // Animate header from bottom
    contactTimeline.fromTo(
      ".contact-header",
      {
        opacity: 0,
        y: 35,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
      }
    );

    // Animate contact cards with stagger from bottom
    contactTimeline.fromTo(
      ".contact-box",
      {
        opacity: 0,
        y: 35,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      },
      "-=0.35"
    );

    return () => {
      contactTimeline.kill();
    };
  }, []);

  return (
    <footer className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <div className="contact-title-group">
            <h3>
              {config.developer.fullName}
              <span className="contact-nickname">{config.developer.nickname}</span>
            </h3>
            <p className="contact-subtitle">
              AI &amp; Machine Learning Student · Software Developer
            </p>
          </div>
          <div className="contact-status">
            <span className="contact-status-dot" aria-hidden="true" />
            Available for projects
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-box contact-card">
            <span className="contact-card-label">Direct Contact</span>
            <div className="contact-info-list">
              <a
                href={`mailto:${config.contact.email}`}
                className="contact-info-item"
                data-cursor="disable"
              >
                <span className="contact-info-icon">
                  <MdEmail />
                </span>
                <span className="contact-info-content">
                  <span className="contact-info-title">Email</span>
                  <span className="contact-info-value">{config.contact.email}</span>
                </span>
                <MdArrowOutward className="contact-info-arrow" />
              </a>

              <div className="contact-info-item contact-info-static">
                <span className="contact-info-icon">
                  <MdLocationOn />
                </span>
                <span className="contact-info-content">
                  <span className="contact-info-title">Location</span>
                  <span className="contact-info-value">
                    Assam, {config.social.location}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="contact-box contact-card">
            <span className="contact-card-label">Connect &amp; Socials</span>
            <div className="contact-social-grid">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="disable"
                  className="contact-social-pill"
                >
                  <span>{social.label}</span>
                  <MdArrowOutward />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-footer">
          <p className="contact-copyright">
            <MdCopyright />
            <span>
              {new Date().getFullYear()} {config.developer.fullName} ·{" "}
              {config.developer.nickname}
            </span>
          </p>
          <button
            type="button"
            onClick={handleBackToTop}
            className="contact-top-btn"
            data-cursor="disable"
          >
            Back to top <MdArrowUpward />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
