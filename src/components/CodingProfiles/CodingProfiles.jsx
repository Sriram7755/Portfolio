import React from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import { FaCode, FaExternalLinkAlt, FaTrophy, FaMedal } from 'react-icons/fa';
import { codingProfiles } from '../../data/portfolioData';
import './CodingProfiles.css';

const getProfileIcon = (platform) => {
  switch (platform) {
    case 'LeetCode':
      return <SiLeetcode className="platform-icon leetcode" />;
    case 'GeeksforGeeks':
      return <SiGeeksforgeeks className="platform-icon gfg" />;
    default:
      return <FaCode className="platform-icon skillrack" />;
  }
};

const CodingProfiles = () => {
  return (
    <section id="profiles" className="profiles-section">
      <div className="section-container">
        
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">05 // Algorithmic Proficiency</span>
          <h2 className="section-title">Competitive Coding Profiles</h2>
          <p className="section-subtitle">
            Consistent problem-solving metrics across top competitive programming platforms.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="profiles-grid">
          {codingProfiles.map((profile, idx) => (
            <motion.div
              key={profile.platform}
              className="profile-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              {/* Card Header */}
              <div className="profile-card-header">
                <div className="platform-info">
                  {getProfileIcon(profile.platform)}
                  <div>
                    <h3 className="platform-name">{profile.platform}</h3>
                    <span className="platform-username">@{profile.username}</span>
                  </div>
                </div>
                <a
                  href={profile.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-external-btn"
                  title={`View ${profile.platform} Profile`}
                >
                  <FaExternalLinkAlt />
                </a>
              </div>

              {/* Stat Metric Grid */}
              <div className="profile-stats-row">
                <div className="profile-stat-box">
                  <span className="stat-box-value gradient-text">{profile.solved}</span>
                  <span className="stat-box-label">Problems Solved</span>
                </div>

                <div className="profile-stat-box">
                  <span className="stat-box-metric">{profile.rating}</span>
                  <span className="stat-box-label">Rating / Score</span>
                </div>
              </div>

              {/* Footer Rank Badge */}
              <div className="profile-footer">
                <FaTrophy className="trophy-icon" style={{ color: profile.accent }} />
                <span className="profile-rank-text">{profile.rank}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CodingProfiles;
