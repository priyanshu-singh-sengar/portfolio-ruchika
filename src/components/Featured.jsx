import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Heart, Share2, MessageCircle } from 'lucide-react';
import './Featured.css';

const featuredItems = [
  {
    type: "Event Logistics & Management",
    title: "Youth Mental Health Conclave",
    description: "Led end-to-end planning and execution for the region's second-best counseling center. Managed speaker coordination, media outreach, and on-day operations for 200+ attendees.",
    stats: { likes: "142", comments: "18" },
    gradient: "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))"
  },
  {
    type: "Design & Campaign",
    title: "Know Your Emotions / Go for Gomti",
    description: "Created high-impact graphic collateral driving community awareness and online participation for mental health and environmental campaigns.",
    stats: { likes: "89", comments: "5" },
    gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(59, 130, 246, 0.2))"
  },
  {
    type: "Publication",
    title: "Whisper of Her Hope",
    description: "Published creative writing and poetry exploring themes of mental health, human resilience, and emotional depth.",
    stats: { likes: "215", comments: "34" },
    gradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(239, 68, 68, 0.2))"
  }
];

const Featured = () => {
  return (
    <section className="section featured-section" id="featured">
      <div className="container">
        <motion.div 
          className="featured-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="featured-subtitle">Highlights from my biggest projects and campaigns</p>
        </motion.div>

        <div className="featured-grid">
          {featuredItems.map((item, index) => (
            <motion.div 
              className="featured-card glass-card"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div 
                className="featured-image-placeholder"
                style={{ background: item.gradient }}
              >
                <span className="placeholder-text">{item.title.charAt(0)}</span>
              </div>
              
              <div className="featured-content">
                <span className="featured-type">{item.type}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                
                <div className="featured-footer">
                  <div className="social-stats">
                    <span><Heart size={14} /> {item.stats.likes}</span>
                    <span><MessageCircle size={14} /> {item.stats.comments}</span>
                  </div>
                  <a href="#" className="view-link">
                    View Project <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
