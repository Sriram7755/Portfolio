import React from 'react';
import ThreeCanvas from './components/3d/ThreeCanvas';
import LoadingScreen from './components/ui/LoadingScreen';
import ProgressIndicator from './components/ui/ProgressIndicator';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import MyWork from './components/MyWork/MyWork';
import CodingProfiles from './components/CodingProfiles/CodingProfiles';
import Achievements from './components/Achievements/Achievements';
import Certificates from './components/Certificates/Certificates';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <div className="portfolio-app">
      {/* 3D Immersive WebGL Background */}
      <ThreeCanvas />

      {/* Preloader & Progress HUD */}
      <LoadingScreen />
      <ProgressIndicator />

      {/* Floating Navigation Header */}
      <Navbar />

      {/* Main Storytelling Content Overlay */}
      <main className="content-overlay">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Experience />
        <MyWork />
        <CodingProfiles />
        <Achievements />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;