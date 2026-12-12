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
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="logo-mark">&lt;/&gt;</span>
              <span>Sriram S</span>
            </a>
            <p className="footer-tagline">
              Software Engineer &bull; AI/ML Engineer &bull; Backend &amp; Cloud Systems
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#achievements">Achievements</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-socials">
            <a
              href={personalDetails.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={personalDetails.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={personalDetails.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              title="LeetCode"
            >
              <SiLeetcode />
            </a>
            <a
              href={`mailto:${personalDetails.contact.email}`}
              aria-label="Email"
              title="Email"
            >
              <FaEnvelope />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="btn-back-top"
              aria-label="Back to Top"
              title="Back to Top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Sriram S. All rights reserved.</p>
          <p className="footer-credit">Built with React &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
