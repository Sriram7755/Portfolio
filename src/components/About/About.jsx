import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCodeBranch, FaServer, FaBrain } from 'react-icons/fa';
import { personalDetails } from '../../data/portfolioData';
import profile_img from '../../assets/profile1.jpg';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">01 // Engineering Focus</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Architecting robust software systems, machine learning pipelines, and backend solutions.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Avatar & Quick Info */}
          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-image-card glass-card">
              <img src={profile_img} alt="Sriram S Profile" className="about-profile-img" />
              <div className="about-badge-overlay">
                <span className="degree-tag">B.E. CSE (AI & ML)</span>
                <span className="cgpa-tag">CGPA: {personalDetails.education.cgpa}</span>
              </div>
            </div>

            {/* Education Card */}
            <div className="education-card glass-card">
              <div className="edu-icon">
                <FaGraduationCap />
              </div>
              <div className="edu-details">
                <h3>{personalDetails.education.institution}</h3>
                <p className="edu-degree">{personalDetails.education.degree}</p>
                <div className="edu-meta">
                  <span>Current CGPA: <strong>{personalDetails.education.cgpa}</strong></span>
                  <span className="edu-status">• {personalDetails.education.status}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Engineering Narrative & Core Focus */}
          <motion.div
            className="about-right"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-narrative glass-card">
              <h3 className="narrative-heading">
                Engineering Practical, Scalable, & Intelligent Systems
              </h3>
              <p className="narrative-p">
                I am a Computer Science & Engineering (Artificial Intelligence & Machine Learning) student with a strong foundation in <strong>Java backend development</strong>, <strong>full-stack web engineering</strong>, and <strong>machine learning pipelines</strong>.
              </p>
              <p className="narrative-p">
                My engineering approach combines rigorous algorithmic problem-solving with modern system design principles. Whether architecting REST APIs with Spring Boot, training predictive ML models, or containerizing microservices for cloud deployment on AWS, I focus on building reliable products that solve real-world problems.
              </p>

              {/* Core Pillars */}
              <div className="about-pillars">
                <div className="pillar-item">
                  <div className="pillar-icon">
                    <FaServer />
                  </div>
                  <div>
                    <h4>Backend & Systems</h4>
                    <p>Object-Oriented Design, Java, Spring Boot, Microservices, and REST APIs.</p>
                  </div>
                </div>

                <div className="pillar-item">
                  <div className="pillar-icon">
                    <FaBrain />
                  </div>
                  <div>
                    <h4>AI & Machine Learning</h4>
                    <p>Predictive modeling, Scikit-learn, NLP, Transformers, RAG, and MLOps pipelines.</p>
                  </div>
                </div>

                <div className="pillar-item">
                  <div className="pillar-icon">
                    <FaCodeBranch />
                  </div>
                  <div>
                    <h4>Problem Solving & Cloud</h4>
                    <p>Algorithmic practice across 1900+ platform problems and cloud automation.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;