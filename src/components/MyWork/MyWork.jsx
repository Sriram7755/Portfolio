import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaArrowRight,
  FaLayerGroup,
  FaCheck,
} from 'react-icons/fa';
import { projectsData } from '../../data/portfolioData';
import { SectionHeader } from '../ui/MotionPrimitives';
import ProjectModal from './ProjectModal';
import './MyWork.css';

const ArchitectureBlueprint = ({ project, onInspect, wide = false }) => {
  const flowSteps = project.architectureFlow || project.tech.slice(0, 4);

  return (
    <div
      className={`case-blueprint glass-medium interactive ${wide ? 'is-wide' : ''}`}
      onClick={() => onInspect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(project);
        }
      }}
      aria-label={`Inspect ${project.title} system architecture`}
    >
      <div className="blueprint-grid-bg" aria-hidden="true" />

      <div className="blueprint-header">
        <span className="blueprint-id">CASE STUDY {project.id}{project.year ? ` · ${project.year}` : ''}</span>
        <span className="blueprint-cat">{project.category}</span>
      </div>

      <div className={`blueprint-flow ${wide ? 'flow-horizontal' : 'flow-vertical'}`}>
        {flowSteps.map((step, i) => (
          <React.Fragment key={step}>
            <div className="flow-node">
              <span className="flow-node-idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="flow-node-label">{step}</span>
            </div>
            {i < flowSteps.length - 1 && (
              <span className="flow-connector" aria-hidden="true">
                {wide ? '→' : '↓'}
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="blueprint-outcome">
        <span className="outcome-label">Verified Impact</span>
        <p className="outcome-copy">{project.outcome}</p>
      </div>
    </div>
  );
};

const MyWork = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="04 / Selected Case Studies"
          title="Engineering & AI Case Studies"
        />

        <div className="case-studies-stack">
          {projectsData.map((project, index) => {
            const isFullWidth = index === 2;
            const isReversed = index === 1 || index === 3;

            if (isFullWidth) {
              return (
                <motion.article
                  key={project.id}
                  className="case-study-item case-full-spread"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="spread-header">
                    <div className="case-meta-line">
                      <span className="case-num">{project.id}</span>
                      <span className="case-cat">
                        {project.category}{project.year ? ` · ${project.year}` : ''}
                      </span>
                    </div>
                    <h3 className="case-title">{project.title}</h3>
                    <p className="case-subtitle">{project.subtitle}</p>
                  </div>

                  <ArchitectureBlueprint
                    project={project}
                    onInspect={setSelectedProject}
                    wide
                  />

                  <div className="spread-body-grid">
                    <div className="spread-col">
                      <h4 className="case-label">Overview</h4>
                      <p className="case-text">{project.description}</p>
                    </div>

                    <div className="spread-col">
                      <h4 className="case-label">Solution</h4>
                      <p className="case-text">{project.solution}</p>
                    </div>

                    <div className="spread-col">
                      <h4 className="case-label">Key Features</h4>
                      {project.features && (
                        <ul className="case-features-list">
                          {project.features.map((feat) => (
                            <li key={feat}>
                              <FaCheck className="case-check-icon" aria-hidden="true" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                  <p className="case-stack-text">
                    <span>Stack:</span> {project.tech.join(' · ')}
                  </p>

                  <div className="case-actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setSelectedProject(project)}
                    >
                      <FaLayerGroup aria-hidden="true" />
                      <span>Full Architecture Modal</span>
                    </button>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link-btn"
                      >
                        <FaExternalLinkAlt aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link-btn"
                      >
                        <FaGithub aria-hidden="true" />
                        <span>GitHub Repository</span>
                        <FaArrowRight className="case-arrow" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                className={`case-study-item case-split ${isReversed ? 'is-reversed' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="case-narrative-col">
                  <div className="case-meta-line">
                    <span className="case-num">{project.id}</span>
                    <span className="case-cat">
                      {project.category}{project.year ? ` · ${project.year}` : ''}
                    </span>
                  </div>

                  <h3 className="case-title">{project.title}</h3>
                  <p className="case-subtitle">{project.subtitle}</p>
                  <p className="case-lead">{project.description}</p>

                  {project.features && (
                    <div className="case-features-wrap">
                      <h4 className="case-label">Key Capabilities</h4>
                      <ul className="case-features-list">
                        {project.features.map((feat) => (
                          <li key={feat}>
                            <FaCheck className="case-check-icon" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="case-stack-text">
                    <span>Technology Stack:</span> {project.tech.join(' · ')}
                  </p>

                  <div className="case-actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setSelectedProject(project)}
                    >
                      <FaLayerGroup aria-hidden="true" />
                      <span>Full Architecture Modal</span>
                    </button>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link-btn"
                      >
                        <FaExternalLinkAlt aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link-btn"
                      >
                        <FaGithub aria-hidden="true" />
                        <span>GitHub</span>
                        <FaArrowRight className="case-arrow" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Sticky Visual Blueprint Column */}
                <div className="case-visual-col">
                  <ArchitectureBlueprint
                    project={project}
                    onInspect={setSelectedProject}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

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
