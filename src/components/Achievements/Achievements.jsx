import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaArrowUp, FaCertificate, FaCode } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import {
  codingProfiles,
  certificationsData,
} from '../../data/portfolioData';
import { SectionHeader } from '../ui/MotionPrimitives';
import './Achievements.css';

const buildCategories = () => {
  const leetcode = codingProfiles.find((p) => p.platform === 'LeetCode');
  const gfg = codingProfiles.find((p) => p.platform === 'GeeksforGeeks');
  const skillrack = codingProfiles.find((p) => p.platform === 'SkillRack');

  return [
    {
      id: 'leetcode',
      label: 'LeetCode',
      navMeta: leetcode ? `${leetcode.solved} Solved` : '',
      icon: SiLeetcode,
      organization: `LeetCode • @${leetcode?.username}`,
      title: 'Competitive Coding on LeetCode',
      mainStat: leetcode?.solved || '330+',
      mainStatLabel: 'Problems Solved',
      supportingStats: [
        { label: 'Rating', value: leetcode?.rating || '1531 Max Rating' },
        { label: 'Standing', value: leetcode?.rank || 'Global Rank: 315,434' },
      ],
      description:
        'Consistent algorithmic problem solving across DSA, dynamic programming, and graphs.',
      link: leetcode?.link,
      linkLabel: 'View LeetCode Profile',
    },
    {
      id: 'geeksforgeeks',
      label: 'GeeksforGeeks',
      navMeta: 'Rank 10 / 1200+',
      icon: SiGeeksforgeeks,
      organization: `GeeksforGeeks • @${gfg?.username}`,
      title: 'Institute Top-10 Problem Solver',
      mainStat: gfg?.solved || '400+',
      mainStatLabel: 'Problems Solved',
      supportingStats: [
        { label: 'Coding Score', value: gfg?.rating || 'Overall Score: 950+' },
        { label: 'Institute Standing', value: gfg?.rank || 'Institute Rank: 10 / 1200+' },
      ],
      description:
        'Top-10 institute coder out of 1,200+ students at Sri Eshwar College of Engineering.',
      link: gfg?.link,
      linkLabel: 'View GeeksforGeeks Profile',
    },
    {
      id: 'skillrack',
      label: 'SkillRack',
      navMeta: skillrack ? `${skillrack.solved} Solved` : '',
      icon: FaCode,
      organization: `SkillRack • ${skillrack?.username}`,
      title: 'Algorithmic Foundation & Gold Badges',
      mainStat: skillrack?.solved || '1300+',
      mainStatLabel: 'Challenges Solved',
      supportingStats: [
        { label: 'Recognition', value: skillrack?.rating || 'Gold Badges' },
        { label: 'Category', value: skillrack?.rank || 'Top Algorithmic Solver' },
      ],
      description:
        'High-volume foundational problem solving across C, C++, Java, and Python.',
      link: skillrack?.link,
      linkLabel: 'Visit SkillRack',
    },
    {
      id: 'certifications',
      label: 'Certifications',
      navMeta: `${certificationsData.length} Credentials`,
      icon: FaCertificate,
      organization: 'Oracle • AWS • HackerRank • Udemy • Infosys • GeeksforGeeks',
      title: 'Verified Technical Certifications',
      mainStat: String(certificationsData.length),
      mainStatLabel: 'Verified Credentials',
      supportingStats: [
        { label: 'Cloud & AI Accreditations', value: 'AWS Cloud & AI Practitioner + Oracle Agentic AI (2026)' },
        { label: 'Core Domains', value: 'Cloud, AI, Software Engineering, Java & Python' },
      ],
      description:
        'Industry certifications across AWS, Oracle Agentic AI, HackerRank, Java, Python, and Web Engineering.',
      highlights: certificationsData.map((c) => ({
        title: c.title,
        meta: `${c.issuer} • ${c.year}`,
        link: c.link,
      })),
    },
  ];
};

const Achievements = () => {
  const categories = buildCategories();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const shouldReduceMotion = useReducedMotion();

  const activeItem = categories[activeIndex] || categories[0];
  const ActiveIcon = activeItem.icon;

  const handleKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % categories.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + categories.length) % categories.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = categories.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="achievements" className="achievements-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="05 / Achievements & Milestones"
          title="Achievements & Verified Metrics"
        />

        <div className="achievements-split-layout">
          {/* LEFT PANEL: Dynamic Achievement Details (Appears first on mobile) */}
          <div
            className="achievement-detail-panel glass-subtle"
            role="tabpanel"
            id={`achievement-panel-${activeItem.id}`}
            aria-labelledby={`achievement-tab-${activeItem.id}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                className="detail-panel-inner"
                initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="detail-header-row">
                  <span className="detail-org">
                    <ActiveIcon className="detail-org-icon" aria-hidden="true" />
                    <span>{activeItem.organization}</span>
                  </span>
                </div>

                <h3 className="detail-title">{activeItem.title}</h3>

                {/* Main + Supporting Statistics Row */}
                <div className="detail-stats-bar">
                  <div className="detail-main-stat">
                    <span className="main-stat-value">{activeItem.mainStat}</span>
                    <span className="main-stat-label">{activeItem.mainStatLabel}</span>
                  </div>

                  <div className="detail-supporting-stats">
                    {activeItem.supportingStats.map((stat) => (
                      <div key={stat.label} className="supporting-stat-item">
                        <span className="supporting-stat-label">{stat.label}</span>
                        <span className="supporting-stat-val">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="detail-description">{activeItem.description}</p>

                {/* Detailed Certifications List */}
                {activeItem.highlights && (
                  <ul className="detail-highlights-list">
                    {activeItem.highlights.map((item) => (
                      <li key={item.title} className="detail-highlight-row">
                        <div className="highlight-row-main">
                          <span className="highlight-row-title">{item.title}</span>
                          <span className="highlight-row-meta">{item.meta}</span>
                        </div>
                        {item.link && (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="highlight-verify-link"
                          >
                            <span>Verify</span>
                            <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}

                {/* External Profile Link */}
                {activeItem.link && (
                  <div className="detail-footer-action">
                    <a
                      href={activeItem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-external-link"
                    >
                      <span>{activeItem.linkLabel}</span>
                      <FaArrowUp className="diagonal-arrow" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT PANEL: Vertical Selectable Navigation List */}
          <div
            className="achievement-nav-panel"
            role="tablist"
            aria-label="Achievement Categories"
            aria-orientation="vertical"
          >
            {categories.map((cat, idx) => {
              const isSelected = idx === activeIndex;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`achievement-tab-${cat.id}`}
                  aria-selected={isSelected}
                  aria-controls={`achievement-panel-${cat.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`achievement-nav-item ${isSelected ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className="nav-item-indicator" aria-hidden="true" />
                  <span className="nav-item-index">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="nav-item-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="nav-item-text">
                    <span className="nav-item-label">{cat.label}</span>
                    <span className="nav-item-meta">{cat.navMeta}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
