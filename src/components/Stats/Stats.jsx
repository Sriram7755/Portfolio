import React from 'react';
import { motion } from 'framer-motion';
import { quickStats } from '../../data/portfolioData';
import { CountUpValue } from '../ui/MotionPrimitives';
import './Stats.css';

const Stats = () => {
  return (
    <section className="stats-ledger-section" aria-label="Verified Engineering Metrics">
      <div className="stats-ledger-container">
        <div className="stats-ledger-row">
          {quickStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="ledger-cell"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.36, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="ledger-value">
                <CountUpValue value={stat.value} />
              </div>
              <div className="ledger-label">{stat.label}</div>
              <div className="ledger-subtext">{stat.subtext}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
