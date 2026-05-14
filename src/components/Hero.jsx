import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import './Hero.css';

// Custom LinkedIn Icon since it was removed from Lucide
const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="pulse-dot"></span>
            Open to Work
          </motion.div>
          
          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient">Ruchika Singh</span>
          </h1>
          
          <h2 className="hero-subtitle">
            Bridging Human Behavior & Operational Excellence
          </h2>
          
          <p className="hero-description">
            Final-Year Psychology Student | HR | Social Media Management | Graphic Design | Event Management | Mental Health Advocacy
          </p>
          
          <div className="hero-cta">
            <a href="#about" className="btn btn-primary">
              Explore My Work <ArrowRight size={18} />
            </a>
            <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <Download size={18} /> Resume
            </a>
            <a href="mailto:ruchika.singh.psychology@gmail.com" className="btn btn-outline">
              <Mail size={18} /> Contact
            </a>
          </div>

          <div className="social-links">
            <a href="https://www.linkedin.com/in/ruchika-singh-b1a868282/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="profile-wrapper glass-card">
            {/* Using actual profile picture from public folder */}
            <div className="profile-image-placeholder animate-float">
              <img src="/1775230524517.jpg" alt="Ruchika Singh Profile" className="profile-image" />
            </div>
            
            <motion.div 
              className="floating-badge badge-1 glass-card"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              💼 HR Intern
            </motion.div>
            
            <motion.div 
              className="floating-badge badge-2 glass-card"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              📱 Social Media Manager
            </motion.div>
            
            <motion.div 
              className="floating-badge badge-3 glass-card"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
            >
              ✨ Event Coordinator
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
