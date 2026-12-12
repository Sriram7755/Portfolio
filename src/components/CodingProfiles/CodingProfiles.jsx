import React from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import { FaCode, FaArrowUp } from 'react-icons/fa';
import { codingProfiles } from '../../data/portfolioData';
import { SectionHeader, CountUpValue } from '../ui/MotionPrimitives';
import './CodingProfiles.css';

const getProfileIcon = (platform) => {
  switch (platform) {
    case 'LeetCode':
      return <SiLeetcode className="platform-icon leetcode" aria-hidden="true" />;
    case 'GeeksforGeeks':
      return <SiGeeksforgeeks className="platform-icon gfg" aria-hidden="true" />;
    default:
      return <FaCode className="platform-icon skillrack" aria-hidden="true" />;
  }
};

const CodingProfiles = () => {
  const [leadProfile, ...secondaryProfiles] = codingProfiles;

  return (
    <section id="profiles" className="profiles-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="Algorithmic Practice"
          title="Competitive Coding Profiles"
        />

        <div className="profiles-asymmetric-layout">
          {/* Lead Highlight Banner */}
          {leadProfile && (
            <motion.a
              href={leadProfile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-lead-row glass-subtle interactive"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="lead-identity">
                {getProfileIcon(leadProfile.platform)}
                <div>
                  <div className="lead-platform-name">{leadProfile.platform}</div>
                  <div className="lead-username">@{leadProfile.username}</div>
                </div>
              </div>

              <div className="lead-metric-group">
                <div className="lead-metric">
                  <span className="lead-metric-val">
                    <CountUpValue value={leadProfile.solved} />
                  </span>
                  <span className="lead-metric-lbl">Problems Solved</span>
                </div>
                <div className="lead-metric">
                  <span className="lead-metric-text">{leadProfile.rating}</span>
                  <span className="lead-metric-lbl">Peak Rating</span>
                </div>
                <div className="lead-metric">
                  <span className="lead-metric-text">{leadProfile.rank}</span>
                  <span className="lead-metric-lbl">Standing</span>
                </div>
              </div>

              <span className="profile-arrow-cta" aria-hidden="true">
                <FaArrowUp className="diagonal-arrow" />
              </span>
            </motion.a>
          )}

          {/* Secondary Asymmetric Split */}
          <div className="profiles-secondary-grid">
            {secondaryProfiles.map((profile, idx) => (
              <motion.a
                key={profile.platform}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className="profile-secondary-row glass-subtle interactive"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="sec-header">
                  <div className="lead-identity">
                    {getProfileIcon(profile.platform)}
                    <div>
                      <div className="lead-platform-name">{profile.platform}</div>
                      <div className="lead-username">@{profile.username}</div>
                    </div>
                  </div>
                  <span className="profile-arrow-cta" aria-hidden="true">
                    <FaArrowUp className="diagonal-arrow" />
                  </span>
                </div>

                <div className="sec-metrics">
                  <div>
                    <span className="sec-val">
                      <CountUpValue value={profile.solved} />
                    </span>
                    <span className="lead-metric-lbl">Solved</span>
                  </div>
                  <div>
                    <span className="sec-sub">{profile.rating}</span>
                    <span className="lead-metric-lbl">{profile.rank}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
