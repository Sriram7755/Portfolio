import React from 'react';
import { motion } from 'framer-motion';
import { personalDetails } from '../../data/portfolioData';
import { SectionHeader, CountUpValue } from '../ui/MotionPrimitives';
import './Education.css';

const Education = () => {
  const { higherSecondary } = personalDetails.education;

  return (
    <section id="education" className="education-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="06 / Education"
          title="Academic Foundation"
        />

        <motion.div
          className="education-editorial-table"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="edu-editorial-row">
            <div className="edu-col-label">Institution</div>
            <div className="edu-col-primary">
              {personalDetails.education.institution} ({personalDetails.education.period})
            </div>
          </div>

          <div className="edu-editorial-row">
            <div className="edu-col-label">Degree &amp; Specialization</div>
            <div className="edu-col-primary">{personalDetails.education.degree}</div>
          </div>

          <div className="edu-editorial-row">
            <div className="edu-col-label">Academic Standing</div>
            <div className="edu-col-metrics">
              <span className="edu-stat-pair">
                <strong>CGPA:</strong>{' '}
                <span className="edu-accent-num">
                  <CountUpValue value={personalDetails.education.cgpa} />
                </span>{' '}
                <span>/ 10 (4th Semester)</span>
              </span>
              <span className="edu-stat-divider" aria-hidden="true">/</span>
              <span className="edu-stat-pair">
                <strong>Status:</strong> {personalDetails.education.status}
              </span>
              <span className="edu-stat-divider" aria-hidden="true">/</span>
              <span className="edu-stat-pair">
                <strong>GFG Institute Rank:</strong>{' '}
                <span className="edu-accent-num">
                  <CountUpValue value="10" />
                </span>{' '}
                of 1200+
              </span>
            </div>
          </div>

          {higherSecondary && (
            <div className="edu-editorial-row">
              <div className="edu-col-label">Higher Secondary ({higherSecondary.period})</div>
              <div className="edu-col-metrics">
                <span className="edu-stat-pair">
                  <strong>{higherSecondary.institution}</strong>
                </span>
                <span className="edu-stat-divider" aria-hidden="true">/</span>
                <span className="edu-stat-pair">
                  <strong>Percentage:</strong>{' '}
                  <span className="edu-accent-num">{higherSecondary.percentage}</span>
                </span>
              </div>
            </div>
          )}

          <div className="edu-editorial-row">
            <div className="edu-col-label">Campus Location</div>
            <div className="edu-col-secondary">{personalDetails.contact.location}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
