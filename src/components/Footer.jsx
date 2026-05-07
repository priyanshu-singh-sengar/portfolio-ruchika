import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import './Footer.css';

// Custom LinkedIn Icon since it was removed from Lucide
const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2><span className="text-gradient">Ruchika</span> Singh</h2>
            <p>Bridging Human Behavior & Operational Excellence</p>
          </div>
          
          <div className="footer-contact">
            <h3>Get in Touch</h3>
            <a href="mailto:ruchika.singh.psychology@gmail.com" className="contact-link">
              <Mail size={18} /> ruchika.singh.psychology@gmail.com
            </a>
            <p className="contact-link" style={{ cursor: 'default' }}>
              <span className="phone-icon">📞</span> +91 9260912019
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="LinkedIn">
                <LinkedinIcon size={20} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ruchika Singh. All rights reserved.</p>
          <button className="scroll-top glass-card" onClick={scrollToTop} aria-label="Scroll to top">
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
