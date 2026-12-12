import React from 'react';
import { motion } from 'framer-motion';
import { personalDetails } from '../../data/portfolioData';
import { TextReveal } from '../ui/MotionPrimitives';
import './About.css';

const focusPillars = [
  {
    index: '01',
    title: 'Backend & Systems',
    detail: 'Java, Spring Boot, FastAPI, Microservices, and REST APIs.',
  },
  {
    index: '02',
    title: 'AI, ML & RAG',
    detail: 'Scikit-learn, TensorFlow, NLP, RAG, LangGraph, and MLOps.',
  },
  {
    index: '03',
    title: 'Algorithms & Cloud',
    detail: '2,100+ DSA problems solved alongside Docker and AWS.',
  },
];

const About = () => {
  return (
    <section id="about" className="about-section section-divider">
      <div className="section-container">
        <div className="about-editorial-grid">
          {/* Left Sticky Editorial Rail */}
          <div className="about-rail">
            <span className="section-tag">01 / About</span>
            <TextReveal
              text="Engineering Practical, Scalable & Intelligent Systems"
              as="h2"
              className="section-title"
            />

            <aside className="about-facts-panel glass-subtle" aria-label="Academic Overview">
              <div className="fact-row">
                <span className="fact-label">Institution</span>
                <span className="fact-value">{personalDetails.education.institution}</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Degree</span>
                <span className="fact-value">{personalDetails.education.degree}</span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Academic Standing</span>
                <span className="fact-value highlight">
                  CGPA {personalDetails.education.cgpaNote || personalDetails.education.cgpa} ({personalDetails.education.period})
                </span>
              </div>
              <div className="fact-row">
                <span className="fact-label">Location</span>
                <span className="fact-value">{personalDetails.contact.location}</span>
              </div>
            </aside>
          </div>

          {/* Right Spacious Editorial Prose */}
          <motion.div
            className="about-essay-col"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="about-lead">
              Computer Science &amp; Engineering (AI &amp; ML) undergraduate focused on{' '}
              <strong>Java backend development</strong>, <strong>full-stack engineering</strong>, and{' '}
              <strong>applied machine learning</strong>.
            </p>

            <p className="about-body">
              Across two software engineering and MLOps internships and multiple hackathon builds, I combine algorithmic problem-solving with Spring Boot microservices, RAG pipelines, and containerized AWS deployments.
            </p>

            <div className="about-pillars-editorial">
              {focusPillars.map((pillar) => (
                <div key={pillar.index} className="editorial-pillar-col">
                  <span className="pillar-num">{pillar.index}</span>
                  <h3 className="pillar-heading">{pillar.title}</h3>
                  <p className="pillar-copy">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
