import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Leadership from './components/Leadership';
import Featured from './components/Featured';
import SkillsAndEdu from './components/SkillsAndEdu';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Featured />
        <Experience />
        <Leadership />
        <SkillsAndEdu />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
