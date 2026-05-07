import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Layout } from 'lucide-react';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            About <span className="text-gradient">Me</span>
          </motion.h2>

          <div className="about-content">
            <motion.div className="about-text glass-card" variants={itemVariants}>
              <p>
                I am a final-year Applied Psychology student at Amity University with hands-on experience across Human Resources, Social Media Management, Graphic Design, and Event Management. I bring a <strong>human-centric perspective</strong> to every role — understanding people is both my academic focus and my practical edge.
              </p>
              <p>
                I've worked with 4 mental health organizations, contributed to 7 NGOs, and led 30+ social and academic events — including the 'Youth Mental Health Conclave' for one of Lucknow's top counseling centers. Across internships, I've gone from designing awareness campaigns and managing HR pipelines to running social media for a practising psychologist.
              </p>
              <p>
                What I enjoy most is work that combines structure and creativity — whether that's building HR systems, executing events end-to-end, or crafting content that actually reaches people.
              </p>
            </motion.div>

            <motion.div className="about-cards" variants={containerVariants}>
              <motion.div className="feature-card glass-card" variants={itemVariants}>
                <div className="feature-icon"><Users /></div>
                <h3>Human Resources</h3>
                <p>Building systems, managing pipelines, and fostering environments where people thrive.</p>
              </motion.div>

              <motion.div className="feature-card glass-card" variants={itemVariants}>
                <div className="feature-icon"><Layout /></div>
                <h3>Design & Media</h3>
                <p>Crafting visual stories and managing digital presence for mental health advocacy.</p>
              </motion.div>

              <motion.div className="feature-card glass-card" variants={itemVariants}>
                <div className="feature-icon"><Target /></div>
                <h3>Event Management</h3>
                <p>Executing end-to-end events that bridge structure with creative impact.</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
