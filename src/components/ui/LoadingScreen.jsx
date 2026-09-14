import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoadingComplete(true);
            if (onLoaded) onLoaded();
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onLoaded]);

  return (
    <AnimatePresence>
      {!loadingComplete && (
        <motion.div
          className="loading-screen-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="loader-box">
            <div className="loader-logo">
              <span className="loader-icon">&lt;/&gt;</span>
              <span className="loader-name">SRIRAM S</span>
            </div>
            <div className="loader-subtitle">INITIALIZING DIGITAL WORLD...</div>

            {/* Progress Bar */}
            <div className="loader-bar-bg">
              <motion.div
                className="loader-bar-fill"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>

            <div className="loader-percentage">{Math.min(progress, 100)}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
