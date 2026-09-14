import React from 'react';
import { motion } from 'framer-motion';
import { quickStats } from '../../data/portfolioData';
import './Stats.css';

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="section-container">
        <div className="stats-grid">
          {quickStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="stat-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="stat-value gradient-text">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-subtext">{stat.subtext}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
