import React from 'react';
import CustomCursor from './components/CustomCursor';
import BackgroundParticles from './components/BackgroundParticles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#03000a] text-purple-100 overflow-x-hidden selection:bg-purple-500/30 selection:text-white">
      
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Lightweight TS Particles Background */}
      <BackgroundParticles />

      {/* Glassmorphic Navbar */}
      <Navbar />

      {/* Portfolio Sections */}
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Resume />
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />
      
    </div>
  );
}
