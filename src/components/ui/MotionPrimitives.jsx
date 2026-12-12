import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import './MotionPrimitives.css';

/**
 * Minimal top scroll progress indicator powered by GPU-accelerated scaleX.
 */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <motion.div
        className="scroll-progress-fill"
        style={{ scaleX: shouldReduceMotion ? scrollYProgress : scaleX }}
      />
    </div>
  );
};

/**
 * Controlled fade-up reveal for key hero/section headings without excessive word splitting.
 */
export const TextReveal = ({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.h2;

  if (shouldReduceMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  const animProps = immediate
    ? {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
      }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.05 },
      };

  return (
    <MotionTag
      className={`text-reveal-heading ${className}`}
      transition={{ duration: 0.44, delay, ease: [0.16, 1, 0.3, 1] }}
      {...animProps}
    >
      {text}
    </MotionTag>
  );
};

/**
 * Reusable section header with subtle badge + TextReveal heading + subtitle.
 */
export const SectionHeader = ({ tag, title, subtitle }) => {
  return (
    <div className="section-header">
      <motion.span
        className="section-tag"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {tag}
      </motion.span>
      <TextReveal text={title} as="h2" className="section-title" />
      {subtitle && (
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

/**
 * Smooth count-up animation triggered once when entering the viewport.
 * Preserves exact numeric format, decimals, and trailing suffixes (e.g. "330+", "8.19").
 */
export const CountUpValue = ({ value, duration = 650 }) => {
  const ref = useRef(null);
  const [hasTriggered, setHasTriggered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const match = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : '';
  const numericTarget = match ? parseFloat(match[2]) : null;
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;
  const suffix = match ? match[3] : '';

  const [displayValue, setDisplayValue] = useState(() =>
    shouldReduceMotion || numericTarget === null
      ? String(value)
      : `${prefix}${decimals > 0 ? (0).toFixed(decimals) : '0'}${suffix}`
  );

  useEffect(() => {
    if (shouldReduceMotion || numericTarget === null) {
      setDisplayValue(String(value));
      return undefined;
    }

    const el = ref.current;
    if (!el) return undefined;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setHasTriggered(true);
      }
    };

    checkPosition();

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                  setHasTriggered(true);
                }
              });
            },
            { threshold: 0.01 }
          )
        : null;

    if (observer) observer.observe(el);
    window.addEventListener('scroll', checkPosition, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', checkPosition);
    };
  }, [shouldReduceMotion, numericTarget, value]);

  useEffect(() => {
    if (shouldReduceMotion || numericTarget === null || !hasTriggered) {
      return undefined;
    }

    let rafId;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericTarget * eased;
      const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      setDisplayValue(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(String(value));
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasTriggered, shouldReduceMotion, numericTarget, decimals, prefix, suffix, duration, value]);

  return <span ref={ref}>{displayValue}</span>;
};
