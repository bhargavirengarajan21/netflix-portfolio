import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const LinkedInBadge = () => {
  return (
    <section id="linkedin-badge">
      <h2>Connect with Me</h2>
      <p className="connect-text">
        Software Engineer working across Java, Spring Boot, React and AI tooling. Open to new opportunities.
      </p>
      <div className="connect-links">
        <a className="connect-link" href="https://www.linkedin.com/in/bhargavi-r21" target="_blank" rel="noopener noreferrer">
          <FaLinkedin /> LinkedIn
        </a>
        <a className="connect-link" href="https://github.com/bhargavirengarajan21" target="_blank" rel="noopener noreferrer">
          <FaGithub /> GitHub
        </a>
        <a className="connect-link" href="mailto:bhargavirengarajan21@gmail.com">
          <FaEnvelope /> Email
        </a>
      </div>
    </section>
  );
};

export default LinkedInBadge;
