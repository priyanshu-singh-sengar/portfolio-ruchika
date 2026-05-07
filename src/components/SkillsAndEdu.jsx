import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Book } from 'lucide-react';
import './SkillsAndEdu.css';

const topSkills = ["Human Resources", "Social Media Management", "Event Planning & Management"];
const allSkills = [
  "HR Administration", "Recruitment & Onboarding", "Graphic Design", 
  "Canva", "Social Media Marketing", "Content Writing", 
  "Visual Communication", "Digital Outreach", "Microsoft Office", 
  "Research Skills", "Professional Communication", "Organizational Leadership"
];

const SkillsAndEdu = () => {
  return (
    <section className="section skills-edu-section" id="skills">
      <div className="container">
        <div className="skills-edu-grid">
          
          {/* Skills Column */}
          <motion.div 
            className="skills-column"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              Core <span className="text-gradient">Skills</span>
            </h2>
            
            <div className="top-skills">
              {topSkills.map((skill, idx) => (
                <div key={idx} className="top-skill-item glass-card">
                  <div className="skill-dot"></div>
                  {skill}
                </div>
              ))}
            </div>
            
            <div className="all-skills">
              {allSkills.map((skill, idx) => (
                <span key={idx} className="skill-tag">{skill}</span>
              ))}
            </div>
          </motion.div>

          {/* Education Column */}
          <motion.div 
            className="edu-column"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <span className="text-gradient">Education</span>
            </h2>
            
            <div className="edu-card glass-card">
              <div className="edu-icon"><GraduationCap size={28} /></div>
              <div className="edu-content">
                <h3>Amity University Lucknow Campus</h3>
                <p className="degree">B.A. (Hons) Applied Psychology</p>
                <div className="edu-meta">
                  <span>Jul 2023 – Jul 2026</span>
                  <span className="cgpa">CGPA: 8.58</span>
                </div>
              </div>
            </div>

            <div className="edu-card glass-card">
              <div className="edu-icon"><Book size={28} /></div>
              <div className="edu-content">
                <h3>Army Public School, Lucknow</h3>
                <p className="degree">Class XII (CBSE)</p>
                <div className="edu-meta">
                  <span>Mar 2023</span>
                </div>
              </div>
            </div>
            
            <div className="publications-card glass-card" style={{ marginTop: '2rem' }}>
              <h3>Publications</h3>
              <p><i>Whisper of Her Hope</i></p>
              <span className="tag">Poetry & Creative Writing</span>
            </div>
            
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default SkillsAndEdu;
