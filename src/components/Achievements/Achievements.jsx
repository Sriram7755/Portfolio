import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaCalendarAlt, FaStar } from 'react-icons/fa';
import { achievementsData } from '../../data/portfolioData';
import './Achievements.css';

const Achievements = () => {
  return (
    <section id="achievements" className="achievements-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">06 // Honors & Competitions</span>
          <h2 className="section-title">Recognitions & Hackathons</h2>
          <p className="section-subtitle">
            National hackathon wins, ideathon awards, and engineering honors.
          </p>
        </div>

        {/* Achievements Timeline Grid */}
        <div className="achievements-grid">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={item.title}
              className="achievement-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="ach-badge-row">
                <span className="ach-year-badge">
                  <FaCalendarAlt /> {item.year}
                </span>
                <span className="ach-event-tag">{item.event}</span>
              </div>

              <h3 className="ach-title">{item.title}</h3>
              <p className="ach-description">{item.description}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
