// src/components/Modal.jsx
import React, { useEffect } from "react";
import { createPortal } from "react-dom";

const Modal = ({ open, onClose, title, description, image, link, tools }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  // Rendered on <body> so the modal sits above the hero, cards and scroll arrows
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content project-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-header">
            <button className="modal-close" onClick={onClose} aria-label="Close">&times;</button>
            <img src={image} alt={title} className="modal-image" />
            {(link?.githubLink || link?.websiteLink) && (
                <div className="hero-buttons">
                {link.githubLink && (
                  <a className="hero-btn hero-btn-play" href={link.githubLink} target="_blank" rel="noopener noreferrer">
                    <span className="hero-btn-icon">&#9654;</span> Code
                  </a>
                )}
                {link.websiteLink && (
                  <a className="hero-btn hero-btn-list" href={link.websiteLink} target="_blank" rel="noopener noreferrer">
                    <span className="hero-btn-icon">+</span> Live
                  </a>
                )}
                </div>
            )}
        </div>
        <h2 className="modal-title">{title}</h2>
        <p className="modal-desc">{description}</p>
        {tools?.length > 0 && (
          <div className="modal-tools">
            {tools.map((tool) => <span className="modal-tool" key={tool}>{tool}</span>)}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default Modal;
