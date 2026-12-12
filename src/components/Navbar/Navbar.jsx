import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaBars, FaTimes, FaFileDownload, FaSun, FaMoon } from 'react-icons/fa';
import { personalDetails } from '../../data/portfolioData';
import './Navbar.css';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Internships', href: '#internships' },
  { name: 'Hackathons & Awards', href: '#hackathons' },
  { name: 'Contact', href: '#contact' },
];

let hasNavbarIntroPlayed = false;

const Navbar = ({ introComplete = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const skipEntrance = shouldReduceMotion || hasNavbarIntroPlayed;
  const canReveal = introComplete || skipEntrance;

  useEffect(() => {
    if (canReveal) {
      hasNavbarIntroPlayed = true;
    }
  }, [canReveal]);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F4FAF7' : '#0B1110');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      setScrolled(window.scrollY > 16);

      const scrollPosition = window.scrollY + 150;
      let current = 'home';

      for (const item of navItems) {
        const id = item.href.substring(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }

      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <motion.a
          href="#home"
          className="nav-logo"
          aria-label="Sriram S Home"
          initial={skipEntrance ? false : { opacity: 0, y: -16 }}
          animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
          transition={{ duration: 0.38, delay: canReveal ? 0.02 : 0, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="logo-wordmark">
            Sriram<span className="logo-accent">.</span>
          </span>
        </motion.a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {navItems.map((item, idx) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            const startY = idx % 2 === 0 ? -20 : 20;
            return (
              <motion.a
                key={item.name}
                href={item.href}
                className={`nav-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                initial={skipEntrance ? false : { opacity: 0, y: startY }}
                animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: startY }}
                transition={{
                  duration: 0.42,
                  delay: canReveal ? 0.05 + idx * 0.04 : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <span>{item.name}</span>
                {isActive && (
                  <motion.span
                    layoutId="navActiveIndicator"
                    className="nav-active-line"
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <motion.button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            initial={skipEntrance ? false : { opacity: 0, y: 20 }}
            animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.4, delay: canReveal ? 0.42 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            {theme === 'dark' ? (
              <FaSun className="theme-icon sun" aria-hidden="true" />
            ) : (
              <FaMoon className="theme-icon moon" aria-hidden="true" />
            )}
          </motion.button>

          <motion.a
            href={personalDetails.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-resume-nav"
            initial={skipEntrance ? false : { opacity: 0, y: -20 }}
            animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.4, delay: canReveal ? 0.46 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <FaFileDownload className="btn-icon-shift" aria-hidden="true" />
            <span>Resume</span>
          </motion.a>

          <motion.button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            initial={skipEntrance ? false : { opacity: 0, y: 20 }}
            animate={canReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.38, delay: canReveal ? 0.14 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="mobile-drawer-inner" aria-label="Mobile Navigation">
              {navItems.map((item) => {
                const sectionId = item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`mobile-nav-link ${activeSection === sectionId ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                );
              })}
              <div className="mobile-drawer-footer">
                <button
                  type="button"
                  className="theme-toggle-btn-mobile"
                  onClick={toggleTheme}
                >
                  {theme === 'dark' ? (
                    <>
                      <FaSun aria-hidden="true" /> Switch to Light Mode
                    </>
                  ) : (
                    <>
                      <FaMoon aria-hidden="true" /> Switch to Dark Mode
                    </>
                  )}
                </button>

                <a
                  href={personalDetails.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaFileDownload aria-hidden="true" /> Download Resume
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
