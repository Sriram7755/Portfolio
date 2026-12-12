import React, { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import { experienceData } from '../../data/portfolioData';
import { SectionHeader } from '../ui/MotionPrimitives';
import './Internships.css';

const Internships = () => {
  const timelineRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 60%'],
  });

  return (
    <section id="internships" className="internships-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="06 / Internships"
          title="Industry Internships"
        />

        <div className="internships-timeline" ref={timelineRef}>
          <div className="internships-track" aria-hidden="true">
            <motion.div
              className="internships-track-progress"
              style={{ scaleY: shouldReduceMotion ? 1 : scrollYProgress }}
            />
          </div>

          {experienceData.map((internship, index) => (
            <motion.article
              key={`${internship.company}-${internship.role}`}
              className="internship-entry"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.42, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="internship-node" aria-hidden="true">
                <FaBriefcase />
              </div>

              <div className="internship-entry-grid">
                <div className="internship-meta-col">
                  <div className="internship-meta-top">
                    <span className="internship-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="internship-badge">
                      {internship.type}{internship.year ? ` · ${internship.year}` : ''}
                    </span>
                  </div>
                  <h3 className="internship-company">{internship.company}</h3>
                  <p className="internship-role">{internship.role}</p>
                </div>

                <div className="internship-detail-col">
                  <ul className="internship-contributions">
                    {internship.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  <div className="internship-tech-line">
                    <span className="tech-line-label">Technologies:</span>
                    <span className="tech-line-items">{internship.skills.join(' · ')}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;
