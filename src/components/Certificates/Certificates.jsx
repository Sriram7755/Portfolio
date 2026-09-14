import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaAward } from 'react-icons/fa';
import { certificationsData } from '../../data/portfolioData';
import './Certificates.css';

const Certificates = () => {
  return (
    <section id="certifications" className="certifications-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">07 // Verified Learning</span>
          <h2 className="section-title">Certifications & Specializations</h2>
          <p className="section-subtitle">
            Industry accreditations in AI, Java, Python, and Software Development.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="certifications-grid">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.title}
              className="cert-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="cert-card-header">
                <div className="cert-badge-icon">
                  <FaCertificate />
                </div>
                <span className="cert-year">{cert.year}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify-link"
                >
                  <span>Verify Credential</span>
                  <FaExternalLinkAlt />
                </a>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certificates;
