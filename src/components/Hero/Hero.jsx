import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode, FaGraduationCap, FaFileDownload, FaArrowRight } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import { personalDetails } from '../../data/portfolioData';
import profile_img from '../../assets/profile1.jpg';
import './Hero.css';

const techBadges = ['Java', 'Spring Boot', 'React', 'Python', 'Machine Learning', 'AWS'];

const systemNodes = [
  { id: 'react', label: 'React.js Frontend', color: '#06b6d4', x: -140, y: -60 },
  { id: 'api', label: 'REST APIs', color: '#3b82f6', x: 0, y: -100 },
  { id: 'springboot', label: 'Spring Boot Microservices', color: '#10b981', x: 140, y: -60 },
  { id: 'db', label: 'MySQL / MongoDB', color: '#8b5cf6', x: 120, y: 70 },
  { id: 'aiml', label: 'AI & ML Models (PyTorch/Scikit)', color: '#ec4899', x: -120, y: 70 },
  { id: 'aws', label: 'AWS Cloud Infrastructure', color: '#f59e0b', x: 0, y: 120 },
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalDetails.primaryRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="grid-bg"></div>
      <div className="hero-container">
        
        {/* Left Column: Hero Text Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Top Badge */}
          <div className="hero-status-badge">
            <span className="pulse-dot"></span>
            <span>Software & AI Engineering Portfolio</span>
          </div>

          {/* Name & Titles */}
          <h1 className="hero-name">
            {personalDetails.name}
          </h1>

          <div className="hero-role-wrapper">
            <span className="role-prefix">Specializing as</span>{' '}
            <motion.span
              key={roleIndex}
              className="hero-role gradient-text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              {personalDetails.primaryRoles[roleIndex]}
            </motion.span>
          </div>

          {/* Headline */}
          <h2 className="hero-headline">
            {personalDetails.headline}
          </h2>

          {/* Supporting Bio */}
          <p className="hero-bio">
            {personalDetails.subheadline}
          </p>

          {/* Tech Badges Strip */}
          <div className="hero-badges">
            {techBadges.map((badge) => (
              <span key={badge} className="tech-badge">
                {badge}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero-cta-group">
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <FaArrowRight />
            </a>
            <a
              href={personalDetails.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FaFileDownload />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Secondary Links */}
          <div className="hero-social-strip">
            <span className="strip-label">Profiles:</span>
            <a href={personalDetails.socials.github} target="_blank" rel="noopener noreferrer" title="GitHub">
              <FaGithub /> GitHub
            </a>
            <a href={personalDetails.socials.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <FaLinkedin /> LinkedIn
            </a>
            <a href={personalDetails.socials.leetcode} target="_blank" rel="noopener noreferrer" title="LeetCode">
              <SiLeetcode /> LeetCode
            </a>
            <a href={personalDetails.socials.gfg} target="_blank" rel="noopener noreferrer" title="GeeksforGeeks">
              <SiGeeksforgeeks /> GeeksforGeeks
            </a>
          </div>
        </motion.div>

        {/* Right Column: Engineering System Architecture Visualization */}
        <motion.div
          className="hero-visual-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="system-visual-card glass-card">
            {/* Header info */}
            <div className="visual-header">
              <div className="window-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="visual-title">system_architecture.diagram</div>
              <div className="visual-status">ACTIVE</div>
            </div>

            {/* Profile Avatar Overlay in Center */}
            <div className="avatar-center-wrapper">
              <img src={profile_img} alt="Sriram S" className="hero-avatar" />
              <div className="avatar-pulse"></div>
            </div>

            {/* Node Animation Canvas */}
            <div className="nodes-canvas">
              {systemNodes.map((node, index) => (
                <motion.div
                  key={node.id}
                  className="system-node"
                  style={{
                    transform: `translate(${node.x}px, ${node.y}px)`,
                    borderColor: node.color,
                  }}
                  animate={{
                    y: [node.y, node.y - 6, node.y],
                  }}
                  transition={{
                    duration: 4 + index,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <span className="node-indicator" style={{ backgroundColor: node.color }}></span>
                  <span className="node-label">{node.label}</span>
                </motion.div>
              ))}

              {/* Connecting Lines SVG Background */}
              <svg className="connections-svg">
                <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="rgba(6, 182, 212, 0.3)" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="rgba(59, 130, 246, 0.3)" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="80%" y2="25%" stroke="rgba(16, 185, 129, 0.3)" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="75%" y2="75%" stroke="rgba(139, 92, 246, 0.3)" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="25%" y2="75%" stroke="rgba(236, 72, 153, 0.3)" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="rgba(245, 158, 11, 0.3)" strokeDasharray="4 4" />
              </svg>
            </div>

            {/* Terminal Footer */}
            <div className="visual-footer">
              <span className="prompt-symbol">&gt;</span>
              <span className="typing-cmd">Executing: fullstack_ml_pipeline.deploy()</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
