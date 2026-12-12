import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaExpand, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { achievementsData } from '../../data/portfolioData';
import { SectionHeader } from '../ui/MotionPrimitives';
import kalamImg from '../../assets/kalam-awards.jpg';
import agriImg from '../../assets/agri-hackathon-web.jpg';
import freshathonImg from '../../assets/freshathon.jpg';
import konguImg from '../../assets/kongu-prize-web.jpg';
import './Hackathons.css';

const findAchievement = (fragment) =>
  achievementsData.find((item) => item.title.toLowerCase().includes(fragment.toLowerCase()));

const kalamEntry = findAchievement('Kalam');
const agriEntry = findAchievement('AGRI-HACKATHON');
const freshathonEntry = findAchievement('FRESHATHON');

const galleryAchievements = [
  {
    id: 'kalam-awards',
    title: kalamEntry?.title || 'Dr. Kalam Young Achiever Award',
    event: kalamEntry?.event || 'Dr. Kalam Awards 2025',
    year: kalamEntry?.year || '2025',
    category: 'Award',
    description:
      kalamEntry?.description ||
      'Honored for outstanding technical excellence, project innovation, and academic contributions.',
    image: kalamImg,
    alt: 'Sriram S receiving the Dr. Kalam Young Achiever Award 2025',
    layoutClass: 'span-wide',
  },
  {
    id: 'agri-hackathon',
    title: agriEntry?.title || '2nd Place — AGRI-HACKATHON',
    event: agriEntry?.event || 'Agri-Hackathon 2026',
    year: agriEntry?.year || '2026',
    category: '2nd Place',
    description:
      agriEntry?.description ||
      'Secured runner-up position for building an innovative ML-driven AgriTech solution for rural supply chains.',
    image: agriImg,
    alt: 'Sriram S holding the Agri-Tech Hackathon 2026 Second Place certificate',
    layoutClass: 'span-compact',
  },
  {
    id: 'freshathon',
    title: freshathonEntry?.title || '2nd Place — FRESHATHON',
    event: freshathonEntry?.event || 'Freshathon Hackathon 2025',
    year: freshathonEntry?.year || '2025',
    category: '2nd Place',
    description:
      freshathonEntry?.description ||
      'Secured 2nd place in a 24-hour rapid product development hackathon competition.',
    image: freshathonImg,
    alt: 'Sriram S and team receiving the Freshathon 2025 2nd Place award',
    layoutClass: 'span-compact',
  },
  {
    id: 'kongu-prize',
    title: '1st Prize — Kongu Hackathon',
    event: 'Kongu Hackathon 2024',
    year: '2024',
    category: '1st Prize',
    description:
      'Awarded 1st Prize at Kongu Hackathon 2024 (Kongu Engineering College).',
    image: konguImg,
    alt: 'Sriram S and team receiving 1st Prize at Kongu Hackathon',
    layoutClass: 'span-wide',
  },
];

const additionalHonors = achievementsData.filter(
  (item) =>
    !item.title.toLowerCase().includes('kalam') &&
    !item.title.toLowerCase().includes('agri-hackathon') &&
    !item.title.toLowerCase().includes('freshathon')
);

const Hackathons = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % galleryAchievements.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + galleryAchievements.length) % galleryAchievements.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? galleryAchievements[lightboxIndex] : null;

  return (
    <section id="hackathons" className="hackathons-section section-divider">
      <div className="section-container">
        <SectionHeader
          tag="07 / Hackathons & Awards"
          title="Hackathons, Awards & Recognition"
        />

        {/* Asymmetric Editorial Photo Gallery */}
        <div className="hackathons-asymmetric-gallery">
          {galleryAchievements.map((item, idx) => (
            <motion.article
              key={item.id}
              className={`hackathon-gallery-item ${item.layoutClass}`}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 16, clipPath: 'inset(0 0 6% 0)' }
              }
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                className="gallery-photo-trigger"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Expand ${item.title} photograph`}
              >
                <div className="gallery-photo-frame">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="gallery-photo-img"
                    loading="lazy"
                  />
                  <span className="gallery-expand-badge" aria-hidden="true">
                    <FaExpand />
                  </span>
                </div>
              </button>

              <div className="gallery-item-caption">
                <div className="gallery-meta-line">
                  <span className="gallery-year">{item.year}</span>
                  <span className="gallery-divider" aria-hidden="true">/</span>
                  <span className="gallery-category">{item.category}</span>
                  <span className="gallery-divider" aria-hidden="true">/</span>
                  <span className="gallery-event">{item.event}</span>
                </div>
                <h3 className="gallery-title">{item.title}</h3>
                <p className="gallery-description">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Supporting Honors Ledger (NIT Trichy & PRASHIDI) */}
        {additionalHonors.length > 0 && (
          <div className="additional-honors-ledger">
            <h3 className="additional-honors-heading">Additional Competition &amp; Expo Honors</h3>
            <div className="additional-honors-grid">
              {additionalHonors.map((honor) => (
                <div key={honor.title} className="additional-honor-row">
                  <div className="honor-meta">
                    <span className="honor-year">{honor.year}</span>
                    <span className="honor-event">{honor.event}</span>
                  </div>
                  <h4 className="honor-title">{honor.title}</h4>
                  <p className="honor-desc">{honor.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Accessible Photo Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            onClick={() => setLightboxIndex(null)}
            role="presentation"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="lightbox-dialog glass-medium"
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              onClick={(e) => e.stopPropagation()}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="lightbox-header">
                <div>
                  <span className="lightbox-meta">
                    {activePhoto.year} / {activePhoto.event}
                  </span>
                  <h3 id="lightbox-title" className="lightbox-title">
                    {activePhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="lightbox-close-btn"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photograph lightbox"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="lightbox-media-wrap">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.alt}
                  className="lightbox-img"
                />
              </div>

              <div className="lightbox-footer">
                <p className="lightbox-caption">{activePhoto.description}</p>
                <div className="lightbox-controls">
                  <button
                    type="button"
                    className="lightbox-nav-btn"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev - 1 + galleryAchievements.length) % galleryAchievements.length
                      )
                    }
                    aria-label="Previous achievement photograph"
                  >
                    <FaChevronLeft />
                  </button>
                  <span className="lightbox-counter">
                    {lightboxIndex + 1} / {galleryAchievements.length}
                  </span>
                  <button
                    type="button"
                    className="lightbox-nav-btn"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev + 1) % galleryAchievements.length)
                    }
                    aria-label="Next achievement photograph"
                  >
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hackathons;
