import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { personalDetails } from '../../data/portfolioData';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Left Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-icon">&lt;/&gt;</span>
              <span>SRIRAM S</span>
            </a>
            <p className="footer-tagline">
              Software Engineer | AI/ML Engineer | AWS Specialist
            </p>
          </div>

          {/* Center Navigation Links */}
          <div className="footer-nav">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#profiles">Profiles</a>
            <a href="#achievements">Achievements</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Right Socials & Back to Top */}
          <div className="footer-socials">
            <a
              href={personalDetails.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={personalDetails.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={personalDetails.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              title="LeetCode"
            >
              <SiLeetcode />
            </a>
            <a
              href={`mailto:${personalDetails.contact.email}`}
              title="Email"
            >
              <FaEnvelope />
            </a>
            <button onClick={scrollToTop} className="btn-back-top" title="Back to Top">
              <FaArrowUp />
            </button>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sriram S. All rights reserved.</p>
          <p className="footer-credit">Built with React, Vite & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;