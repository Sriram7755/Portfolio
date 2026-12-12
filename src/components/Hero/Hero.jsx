import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight, FaArrowUp, FaArrowDown, FaFileDownload } from 'react-icons/fa';
import { personalDetails } from '../../data/portfolioData';
import profile_img from '../../assets/profile-portrait.jpg';
import './Hero.css';

const socialLinks = [
  { label: 'GitHub', href: personalDetails.socials.github },
  { label: 'LinkedIn', href: personalDetails.socials.linkedin },
  { label: 'LeetCode', href: personalDetails.socials.leetcode },
  { label: 'GeeksforGeeks', href: personalDetails.socials.gfg },
];

const heroMetadata = [
  { label: 'FOCUS', value: 'Software Engineering' },
  { label: 'SPECIALIZATION', value: 'AI & Machine Learning' },
  { label: 'EDUCATION', value: 'B.E. CSE (AI & ML)' },
];

let hasHeroIntroPlayed = false;

const Hero = ({ introComplete = false }) => {
  const shouldReduceMotion = useReducedMotion();
  const skipEntrance = shouldReduceMotion || hasHeroIntroPlayed;
  const canReveal = introComplete || skipEntrance;

  useEffect(() => {
    if (canReveal) {
      hasHeroIntroPlayed = true;
    }
  }, [canReveal]);

  const handleScrollExplore = (e) => {
    const heroSection = e.currentTarget.closest('section');
    const nextSection = heroSection?.nextElementSibling;
    if (nextSection) {
      e.preventDefault();
      nextSection.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-editorial-container">
        {/* Top Editorial Information Strip */}
        <motion.div
          className="hero-masthead-meta"
          initial={skipEntrance ? false : { opacity: 0, y: 6 }}
          animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.38, delay: canReveal ? 0.04 : 0, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>{personalDetails.education.institution}</span>
          <span className="meta-sep" aria-hidden="true">/</span>
          <span>Coimbatore, India</span>
          <span className="meta-sep" aria-hidden="true">/</span>
          <span className="meta-highlight">Open to Software Engineering / AI &amp; ML opportunities</span>
        </motion.div>

        {/* Step 3B: Heading & Professional Designation Reveal */}
        <div className="hero-display-block">
          <div className="hero-name-mask">
            <motion.h1
              className="hero-display-name"
              initial={
                skipEntrance
                  ? false
                  : { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 18 }
              }
              animate={
                canReveal
                  ? { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 }
                  : { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 18 }
              }
              transition={{ duration: 0.54, delay: canReveal ? 0.1 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              {personalDetails.name}
            </motion.h1>
          </div>

          <motion.p
            className="hero-role-line"
            initial={skipEntrance ? false : { opacity: 0, y: 10 }}
            animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.38, delay: canReveal ? 0.22 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            {personalDetails.primaryRoles.join('  —  ')}
          </motion.p>
        </div>

        {/* Step 3C: Introduction, Portrait, CTAs & Staggered Social Links */}
        <div className="hero-asymmetric-grid">
          <div className="hero-narrative-col">
            <motion.p
              className="hero-editorial-headline"
              initial={skipEntrance ? false : { opacity: 0, y: 12 }}
              animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.38, delay: canReveal ? 0.28 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              {personalDetails.headline}
            </motion.p>

            <motion.p
              className="hero-editorial-sub"
              initial={skipEntrance ? false : { opacity: 0, y: 12 }}
              animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.38, delay: canReveal ? 0.34 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              {personalDetails.subheadline}
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={skipEntrance ? false : { opacity: 0, y: 10 }}
              animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.36, delay: canReveal ? 0.4 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              <a href="#projects" className="btn-primary hero-primary-cta">
                <span>View Case Studies</span>
                <FaArrowRight className="cta-arrow-icon" aria-hidden="true" />
              </a>
              <a
                href={personalDetails.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary hero-secondary-cta"
              >
                <FaFileDownload aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            <nav className="hero-editorial-links" aria-label="Developer Profiles">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-profile-link"
                  initial={skipEntrance ? false : { opacity: 0, y: 8 }}
                  animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.3,
                    delay: canReveal ? 0.45 + idx * 0.04 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span>{social.label}</span>
                  <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
                </motion.a>
              ))}
            </nav>
          </div>

          <motion.figure
            className="hero-portrait-col"
            initial={
              skipEntrance
                ? false
                : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)', y: 14 }
            }
            animate={
              canReveal
                ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }
                : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)', y: 14 }
            }
            transition={{ duration: 0.56, delay: canReveal ? 0.18 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-portrait-stage">
              <div className="hero-portrait-frame">
                <img
                  src={profile_img}
                  alt="Sriram S — Software Engineer and AI/ML Engineer"
                  className="hero-portrait-img"
                  loading="eager"
                />
              </div>
              <figcaption className="hero-vertical-caption">
                BASED IN COIMBATORE
              </figcaption>
            </div>
          </motion.figure>
        </div>

        {/* Step 4: Final Settle — Minimal Information Strip & Scroll Explore */}
        <div className="hero-bottom-band">
          <motion.div
            className="hero-info-strip"
            initial={skipEntrance ? false : { opacity: 0, y: 10 }}
            animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.36, delay: canReveal ? 0.5 : 0, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Engineering Summary"
          >
            {heroMetadata.map((item) => (
              <div key={item.label} className="info-strip-cell">
                <span className="info-strip-label">{item.label}</span>
                <span className="info-strip-value">{item.value}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="hero-scroll-row"
            initial={skipEntrance ? false : { opacity: 0 }}
            animate={canReveal ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.32, delay: canReveal ? 0.58 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#about"
              onClick={handleScrollExplore}
              className="scroll-explore-link"
            >
              <span className="scroll-indicator-line" aria-hidden="true" />
              <span className="scroll-indicator-text">SCROLL TO EXPLORE</span>
              <motion.span
                className="scroll-indicator-arrow"
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <FaArrowDown />
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
