import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';
import { certificationsData } from '../../data/portfolioData';
import { SectionHeader } from '../ui/MotionPrimitives';
import './Certificates.css';

const Certificates = () => {
  const featuredCerts = certificationsData.filter(
    (c) => c.issuer !== 'Google Drive Verification'
  );
  const verifiedLinks = certificationsData.filter(
    (c) => c.issuer === 'Google Drive Verification' && Boolean(c.link)
  );

  return (
    <section id="certifications" className="certifications-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="Certifications"
          title="Certifications & Accreditations"
        />

        <div className="certs-asymmetric-wrap">
          {/* Primary Specializations Column */}
          <div className="certs-featured-grid">
            {featuredCerts.map((cert, idx) => (
              <motion.article
                key={cert.title}
                className="cert-editorial-item glass-subtle"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.36, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="cert-meta-line">
                  <span className="cert-issuer-tag">{cert.issuer}</span>
                  <span className="cert-year-text">{cert.year}</span>
                </div>
                <h3 className="cert-item-title">{cert.title}</h3>
                {(cert.badge || cert.link) && (
                  <div className="cert-card-footer">
                    {cert.badge && <span className="cert-badge-note">{cert.badge}</span>}
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-verify-link"
                        aria-label={`Verify ${cert.title}`}
                      >
                        <span>Verify</span>
                        <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>

          {/* Verified Credentials Directory */}
          <div className="certs-directory">
            <h3 className="directory-heading">Verified Training Credentials</h3>
            <div className="directory-list">
              {verifiedLinks.map((cert, idx) => (
                <motion.a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="directory-row"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.32, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="directory-title">{cert.title}</span>
                  <span className="directory-action">
                    <span>Verify</span>
                    <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
