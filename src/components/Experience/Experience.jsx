import React, { useRef } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { experienceData } from '../../data/portfolioData';
import { SectionHeader } from '../ui/MotionPrimitives';
import './Experience.css';

const Experience = () => {
  const timelineRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });

  return (
    <section id="experience" className="experience-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="03 / Experience"
          title="Work & Internship History"
        />

        <div className="editorial-timeline" ref={timelineRef}>
          <div className="timeline-track" aria-hidden="true">
            <motion.div
              className="timeline-track-progress"
              style={{ scaleY: shouldReduceMotion ? 1 : scrollYProgress }}
            />
          </div>

          {experienceData.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              className="timeline-entry"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.42, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span className="marker-dot" />
              </div>

              <div className="timeline-entry-grid">
                <div className="timeline-meta-col">
                  <div className="exp-meta-top">
                    <span className="exp-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="exp-type-label">
                      {exp.type}{exp.year ? ` · ${exp.year}` : ''}
                    </span>
                  </div>
                  <h3 className="exp-role-title">{exp.role}</h3>
                  <p className="exp-company-name">{exp.company}</p>
                </div>

                <div className="timeline-detail-col">
                  <ul className="exp-contributions">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  <p className="exp-stack-line">
                    <span className="stack-prefix">Stack:</span>{' '}
                    {exp.skills.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
