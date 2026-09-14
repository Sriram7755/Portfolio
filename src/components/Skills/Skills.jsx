import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...skillCategories.map((c) => c.category)];

  const filteredCategories =
    activeCategory === 'All'
      ? skillCategories
      : skillCategories.filter((c) => c.category === activeCategory);

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">02 // Technical Capabilities</span>
          <h2 className="section-title">Tech Stack & Infrastructure</h2>
          <p className="section-subtitle">
            Categorized production tools, frameworks, languages, and intelligence stacks.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="skills-filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="skills-grid">
          {filteredCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              className="skill-category-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="category-header">
                <span className="cat-bullet"></span>
                <h3 className="category-title">{cat.category}</h3>
              </div>

              <div className="chips-container">
                {cat.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    className="skill-chip"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <span>{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
