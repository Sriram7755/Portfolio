import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaBuilding, FaCheckCircle } from 'react-icons/fa';
import { experienceData } from '../../data/portfolioData';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">03 // Professional History</span>
          <h2 className="section-title">Work & Internship Experience</h2>
          <p className="section-subtitle">
            Hands-on software development and MLOps engineering roles.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="experience-timeline">
          <div className="timeline-line"></div>

          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.company}
              className="timeline-item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Timeline Icon Node */}
              <div className="timeline-node">
                <FaBriefcase />
              </div>

              {/* Card Body */}
              <div className="timeline-content glass-card">
                <div className="exp-card-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">
                      <FaBuilding /> <span>{exp.company}</span>
                      <span className="exp-type-badge">{exp.type}</span>
                    </div>
                  </div>
                </div>

                {/* Key Bullet Points */}
                <ul className="exp-points">
                  {exp.points.map((point, i) => (
                    <li key={i}>
                      <FaCheckCircle className="check-icon" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Chips */}
                <div className="exp-skills">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="exp-skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
