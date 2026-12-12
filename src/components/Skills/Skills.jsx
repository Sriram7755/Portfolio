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
  FaJava,
  FaMobileAlt,
  FaPalette,
  FaExchangeAlt,
  FaCubes,
  FaProjectDiagram,
  FaNetworkWired,
  FaCommentDots,
  FaRobot,
  FaSitemap,
  FaMicrochip,
  FaCodeBranch,
} from 'react-icons/fa';
import {
  SiPython,
  SiJavascript,
  SiC,
  SiCplusplus,
  SiHtml5,
  SiCss3,
  SiReact,
  SiFramer,
  SiSpringboot,
  SiSpring,
  SiHibernate,
  SiFlask,
  SiFastapi,
  SiJsonwebtokens,
  SiScikitlearn,
  SiTensorflow,
  SiLangchain,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiAmazonwebservices,
  SiDocker,
  SiGithubactions,
  SiMlflow,
  SiRender,
  SiGit,
  SiGithub,
  SiPostman,
  SiGooglecolab,
  SiVercel,
  SiIntellijidea,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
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

const skillIcons = {
  Java: FaJava,
  Python: SiPython,
  JavaScript: SiJavascript,
  C: SiC,
  'C++': SiCplusplus,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  'React.js': SiReact,
  'Framer Motion': SiFramer,
  'Responsive Design': FaMobileAlt,
  'Modern UI/UX': FaPalette,
  'Spring Boot': SiSpringboot,
  'Spring MVC': SiSpring,
  Hibernate: SiHibernate,
  JPA: FaDatabase,
  Flask: SiFlask,
  FastAPI: SiFastapi,
  'REST APIs': FaExchangeAlt,
  Microservices: FaCubes,
  'JWT Authentication': SiJsonwebtokens,
  'Scikit-learn': SiScikitlearn,
  TensorFlow: SiTensorflow,
  'Supervised Learning': FaProjectDiagram,
  'Unsupervised Learning': FaNetworkWired,
  'Deep Learning': FaBrain,
  'Neural Networks': FaNetworkWired,
  NLP: FaCommentDots,
  Transformers: FaRobot,
  RAG: FaLayerGroup,
  LangChain: SiLangchain,
  LangGraph: FaSitemap,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  ChromaDB: FaDatabase,
  Firebase: SiFirebase,
  'AWS (EC2, ECS, ECR, IAM, Route 53, ELB, Auto Scaling)': SiAmazonwebservices,
  Docker: SiDocker,
  'GitHub Actions': SiGithubactions,
  MLflow: SiMlflow,
  Render: SiRender,
  OOP: FaCubes,
  'Data Structures & Algorithms (DSA)': FaCodeBranch,
  DBMS: FaDatabase,
  'Operating Systems': FaMicrochip,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  'Google Colab': SiGooglecolab,
  Vercel: SiVercel,
  'VS Code': VscVscode,
  'IntelliJ IDEA': SiIntellijidea,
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
                    {cat.skills.map((skill) => {
                      const SkillIcon = skillIcons[skill] || Icon;
                      return (
                        <li key={skill} className="matrix-capability-item">
                          <span className="capability-tech-icon" aria-hidden="true">
                            <SkillIcon />
                          </span>
                          <span>{skill}</span>
                        </li>
                      );
                    })}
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
