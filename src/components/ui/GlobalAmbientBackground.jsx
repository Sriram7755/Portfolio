import React, { useEffect, useRef, useState } from 'react';
import './GlobalAmbientBackground.css';

const SECTION_INTENSITY_MAP = {
  home: 'strong',
  about: 'soft',
  skills: 'minimal',
  experience: 'soft',
  projects: 'enhanced',
  achievements: 'soft',
  internships: 'soft',
  hackathons: 'enhanced',
  certifications: 'soft',
  profiles: 'minimal',
  education: 'minimal',
  contact: 'strong',
};

const PARTICLES = [
  { id: 'p1', left: '12%', top: '22%', size: 3, delay: '0s', duration: '24s' },
  { id: 'p2', left: '28%', top: '68%', size: 2, delay: '-6s', duration: '29s' },
  { id: 'p3', left: '54%', top: '34%', size: 2, delay: '-12s', duration: '26s' },
  { id: 'p4', left: '72%', top: '76%', size: 3, delay: '-4s', duration: '32s' },
  { id: 'p5', left: '86%', top: '24%', size: 2, delay: '-15s', duration: '27s' },
  { id: 'p6', left: '42%', top: '84%', size: 2, delay: '-9s', duration: '31s' },
];

/**
 * Persistent global Emerald Intelligence ambient background featuring:
 * - Continuous slow emerald/teal aurora layers
 * - Low-opacity technical grid
 * - Magnetic Neon Spotlight smoothly interpolating toward the cursor
 * - Neon Grid Pulse emitting subtle radial pulses at crossed grid intersections
 */
const GlobalAmbientBackground = () => {
  const [intensity, setIntensity] = useState('strong');
  const containerRef = useRef(null);
  const pulseRef = useRef(null);

  // Section-modulated ambient lighting intensity
  useEffect(() => {
    const sectionIds = Object.keys(SECTION_INTENSITY_MAP);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry && bestEntry.target?.id) {
          const nextIntensity = SECTION_INTENSITY_MAP[bestEntry.target.id] || 'soft';
          setIntensity(nextIntensity);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Magnetic Neon Spotlight + Intersection Neon Grid Pulse (fine-pointer & non-reduced-motion)
  useEffect(() => {
    const el = containerRef.current;
    const pulseEl = pulseRef.current;
    if (!el || typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      el.style.setProperty('--cursor-active', '0');
      return undefined;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;
    let lastCellKey = '';
    let lastPulseTime = 0;

    const getGridStep = () => (window.innerWidth <= 768 ? 44 : 56);

    const updateVars = () => {
      el.style.setProperty('--cursor-x', `${currentX.toFixed(1)}px`);
      el.style.setProperty('--cursor-y', `${currentY.toFixed(1)}px`);
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.12;
      currentY += dy * 0.12;
      updateVars();

      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        updateVars();
        rafId = null;
      }
    };

    const triggerIntersectionPulse = (clientX, clientY) => {
      if (!pulseEl) return;
      const step = getGridStep();
      const ix = Math.round(clientX / step) * step;
      const iy = Math.round(clientY / step) * step;
      const cellKey = `${ix}:${iy}`;
      const now = performance.now();

      if (cellKey !== lastCellKey && now - lastPulseTime > 160) {
        lastCellKey = cellKey;
        lastPulseTime = now;
        pulseEl.style.setProperty('--pulse-x', `${ix}px`);
        pulseEl.style.setProperty('--pulse-y', `${iy}px`);
        pulseEl.classList.remove('is-pulsing');
        void pulseEl.offsetWidth;
        pulseEl.classList.add('is-pulsing');
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.setProperty('--cursor-active', '1');
      triggerIntersectionPulse(e.clientX, e.clientY);

      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerLeave = () => {
      el.style.setProperty('--cursor-active', '0');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="global-ambient-bg"
      data-ambient-intensity={intensity}
      aria-hidden="true"
    >
      {/* Continuous Slow Aurora Gradient Layers */}
      <div className="ambient-aurora-layer">
        <div className="aurora-blob aurora-emerald-primary" />
        <div className="aurora-blob aurora-teal-secondary" />
        <div className="aurora-blob aurora-emerald-deep" />
      </div>

      {/* Section-Modulated Ambient Light Wash */}
      <div className="ambient-section-glow" />

      {/* Base Technical Grid */}
      <div className="ambient-tech-grid-wrap">
        <div className="ambient-grid-horizontal" />
        <div className="ambient-grid-vertical" />
      </div>

      {/* Magnetic Neon Spotlight + Neon Grid Pulse Layers */}
      <div className="ambient-cursor-spotlight" />
      <div className="ambient-tech-grid-highlight" />
      <div className="ambient-grid-intersections" />
      <div ref={pulseRef} className="ambient-grid-pulse" />

      {/* Subtle Ambient Floating Particles */}
      <div className="ambient-particles">
        {PARTICLES.map((particle) => (
          <span
            key={particle.id}
            className="ambient-particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default GlobalAmbientBackground;
