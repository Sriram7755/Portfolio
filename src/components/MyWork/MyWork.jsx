import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaArrowRight, FaLayerGroup } from 'react-icons/fa';
import { projectsData } from '../../data/portfolioData';
import ProjectModal from './ProjectModal';
import './MyWork.css';

const MyWork = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">04 // Featured Engineering Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Production architectures, full-stack microservices, MLOps solutions, and AI platforms.
          </p>
        </div>

        {/* Editorial Projects Layout */}
        <div className="editorial-projects-list">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-editorial-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Top Meta Line */}
              <div className="project-top-meta">
                <span className="project-num-badge">{project.id}</span>
                <span className="project-category-badge">{project.category}</span>
              </div>

              {/* Title & Subtitle */}
              <div className="project-title-group">
                <h3 className="project-editorial-title">{project.title}</h3>
                <p className="project-editorial-subtitle">{project.subtitle}</p>
              </div>

              {/* Description */}
              <p className="project-description-text">{project.description}</p>

              {/* Tech Tags */}
              <div className="project-tech-strip">
                {project.tech.map((t) => (
                  <span key={t} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="project-action-row">
                <button
                  className="btn-secondary"
                  onClick={() => setSelectedProject(project)}
                >
                  <FaLayerGroup />
                  <span>Architecture & Details</span>
                </button>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-btn"
                    title="View GitHub Repository"
                  >
                    <FaGithub /> GitHub <FaArrowRight className="arrow-hover" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default MyWork;