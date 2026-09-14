import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaCheckCircle, FaProjectDiagram, FaLightbulb, FaShieldAlt, FaRocket } from 'react-icons/fa';
import './MyWork.css';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="modal-backdrop" onClick={onClose}>
        <motion.div
          className="modal-container glass-card"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          {/* Modal Header */}
          <div className="modal-header">
            <div>
              <span className="modal-num">{project.id} // {project.category}</span>
              <h2 className="modal-title">{project.title}</h2>
              <p className="modal-subtitle">{project.subtitle}</p>
            </div>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <FaTimes />
            </button>
          </div>

          {/* Modal Body */}
          <div className="modal-body">
            {/* Problem & Solution */}
            <div className="modal-section-grid">
              <div className="modal-box">
                <div className="box-header">
                  <FaLightbulb className="box-icon color-yellow" />
                  <h4>Problem Statement</h4>
                </div>
                <p>{project.problem}</p>
              </div>

              <div className="modal-box">
                <div className="box-header">
                  <FaRocket className="box-icon color-emerald" />
                  <h4>Engineering Solution</h4>
                </div>
                <p>{project.solution}</p>
              </div>
            </div>

            {/* Architecture */}
            <div className="modal-box">
              <div className="box-header">
                <FaProjectDiagram className="box-icon color-cyan" />
                <h4>System Architecture</h4>
              </div>
              <p>{project.architecture}</p>
            </div>

            {/* Outcome */}
            <div className="modal-box">
              <div className="box-header">
                <FaCheckCircle className="box-icon color-violet" />
                <h4>Impact & Outcome</h4>
              </div>
              <p>{project.outcome}</p>
            </div>

            {/* Tech Stack Chips */}
            <div className="modal-tech-wrapper">
              <h4>Technologies Used:</h4>
              <div className="chips-container">
                {project.tech.map((t) => (
                  <span key={t} className="skill-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FaGithub /> View Source Code on GitHub
              </a>
            )}
            <button className="btn-secondary" onClick={onClose}>
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
