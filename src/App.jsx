import React, { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import GlobalAmbientBackground from './components/ui/GlobalAmbientBackground';
import WelcomeLightTrails from './components/ui/WelcomeLightTrails';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import MyWork from './components/MyWork/MyWork';
import Achievements from './components/Achievements/Achievements';
import Internships from './components/Internships/Internships';
import Hackathons from './components/Hackathons/Hackathons';
import Certificates from './components/Certificates/Certificates';
import CodingProfiles from './components/CodingProfiles/CodingProfiles';
import Education from './components/Education/Education';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

const App = () => {
  const [introComplete, setIntroComplete] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-app">
        <WelcomeLightTrails onComplete={handleIntroComplete} />
        <ScrollProgressBar />
        <GlobalAmbientBackground />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar introComplete={introComplete} />

        <main id="main-content" className="content-main">
          <Hero introComplete={introComplete} />
          <Stats />
          <About />
          <Skills />
          <Experience />
          <MyWork />
          <Achievements />
          <Internships />
          <Hackathons />
          <Certificates />
          <CodingProfiles />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
