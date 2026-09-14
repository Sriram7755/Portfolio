import React, { useState, useEffect } from 'react';
import './ProgressIndicator.css';

const steps = [
  { id: 'home', label: '00 // ENTRANCE' },
  { id: 'about', label: '01 // WORKSPACE (ABOUT)' },
  { id: 'skills', label: '02 // TECH WORKSHOP' },
  { id: 'experience', label: '03 // TIMELINE' },
  { id: 'projects', label: '04 // PROJECT LAB' },
  { id: 'profiles', label: '05 // PROFILES' },
  { id: 'achievements', label: '06 // ACHIEVEMENTS' },
  { id: 'certifications', label: '07 // CERTIFICATIONS' },
  { id: 'contact', label: '08 // CONTACT PORTAL' },
];

const ProgressIndicator = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      for (let i = 0; i < steps.length; i++) {
        const el = document.getElementById(steps[i].id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveStepIndex(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="progress-hud-container">
      <div className="hud-label">
        <span className="hud-dot"></span>
        <span>{steps[activeStepIndex]?.label}</span>
      </div>
      <div className="hud-tracks">
        {steps.map((step, idx) => (
          <a
            key={step.id}
            href={`#${step.id}`}
            className={`hud-step-pill ${idx === activeStepIndex ? 'active' : ''}`}
            title={step.label}
            aria-label={step.label}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;
