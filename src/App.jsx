import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCounter from './components/StatsCounter';
import FeaturedProject from './components/FeaturedProject';
import Specialization from './components/Specialization';
import CapstoneProject from './components/CapstoneProject';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      <Navbar />
      <main>
        <Hero />
        <StatsCounter />
        <FeaturedProject />
        <Specialization />
        <CapstoneProject />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
