import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaTimes,
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaProjectDiagram,
  FaLightbulb,
  FaRocket,
} from 'react-icons/fa';
import './MyWork.css';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <motion.div
        className="modal-container glass-medium"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="modal-header">
          <div>
            <span className="modal-num">
              {project.id} / {project.category}
            </span>
            <h2 id="project-modal-title" className="modal-title">
              {project.title}
            </h2>
            <p className="modal-subtitle">{project.subtitle}</p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <FaTimes />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section-grid">
            <div className="modal-box">
              <div className="box-header">
                <FaLightbulb className="box-icon icon-amber" aria-hidden="true" />
                <h3>Problem Statement</h3>
              </div>
              <p>{project.problem}</p>
            </div>

            <div className="modal-box">
              <div className="box-header">
                <FaRocket className="box-icon icon-emerald" aria-hidden="true" />
                <h3>Engineering Solution</h3>
              </div>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="modal-box">
            <div className="box-header">
              <FaProjectDiagram className="box-icon icon-teal" aria-hidden="true" />
              <h3>System Architecture</h3>
            </div>
            <p>{project.architecture}</p>
          </div>

          <div className="modal-box">
            <div className="box-header">
              <FaCheckCircle className="box-icon icon-lime" aria-hidden="true" />
              <h3>Impact &amp; Outcome</h3>
            </div>
            <p>{project.outcome}</p>
          </div>

          <div className="modal-tech-wrapper">
            <h3>Technologies Used</h3>
            <div className="chips-container">
              {project.tech.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-footer-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FaGithub aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaExternalLinkAlt aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectModal;
