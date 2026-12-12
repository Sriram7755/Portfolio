import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaBrain,
  FaDatabase,
  FaCloud,
  FaTools,
  FaLayerGroup,
} from 'react-icons/fa';
import { skillCategories } from '../../data/portfolioData';
import { SectionHeader } from '../ui/MotionPrimitives';
import './Skills.css';

const categoryIcons = {
  'Programming Languages': FaCode,
  'Frontend Development': FaLaptopCode,
  'Backend Development': FaServer,
  'AI & Machine Learning': FaBrain,
  Databases: FaDatabase,
  'Cloud & DevOps': FaCloud,
  'Core Concepts': FaLayerGroup,
  'Development Tools': FaTools,
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    activeCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeCategory);

  return (
    <section id="skills" className="skills-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="02 / Technical Expertise"
          title="Engineering Capabilities & Stack"
        />

        <div className="skills-filter-bar" role="group" aria-label="Filter skills by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`matrix-filter-tab ${activeCategory === cat ? 'active' : ''}`}
              aria-pressed={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="expertise-matrix glass-subtle">
          {filteredCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.category] || FaCode;
            const rowIndex = String(skillCategories.findIndex((c) => c.category === cat.category) + 1).padStart(2, '0');
            return (
              <motion.div
                key={cat.category}
                layout
                className="matrix-row"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.34, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="matrix-domain-col">
                  <span className="matrix-index">{rowIndex}</span>
                  <span className="matrix-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="matrix-domain-title">{cat.category}</h3>
                </div>

                <div className="matrix-items-col">
                  <ul className="matrix-capability-list">
                    {cat.skills.map((skill) => (
                      <li key={skill} className="matrix-capability-item">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
