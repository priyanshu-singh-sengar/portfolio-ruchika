import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    role: "Social Media Manager",
    company: "Adya Vats Psychologist",
    duration: "Apr 2026 – Present",
    type: "Remote · Internship",
    description: "Managing the complete social media presence of a practising psychologist across LinkedIn and Instagram. Responsibilities include content planning, graphic design, caption writing, scheduling, and engagement — building a consistent and credible personal brand for a mental health professional."
  },
  {
    role: "Social Media Manager",
    company: "Life Things",
    duration: "Mar 2026 – Apr 2026",
    type: "Lucknow, Hybrid · Internship",
    description: "Planned and executed social media content strategy for a mental wellness brand, driving consistent brand presence through visual storytelling and data-informed scheduling across platforms."
  },
  {
    role: "Clinical Admin & Outreach Intern",
    company: "Life Things",
    duration: "Jan 2026 – Mar 2026",
    type: "Lucknow, Hybrid · Internship",
    description: "Managed clinical administrative workflows and coordinated outreach efforts, building and maintaining partnerships with mental health professionals and community organizations."
  },
  {
    role: "Human Resource Intern",
    company: "Growth Infi",
    duration: "May 2025 – Jul 2025",
    type: "Nagpur · Internship",
    description: "Directed all HR functions for 20+ interns under direct guidance of the Co-Founder. Designed standardized documentation including training guides, improving onboarding consistency for future cohorts."
  },
  {
    role: "Head of Human Resources",
    company: "Growth Infi",
    duration: "May 2024 – Aug 2024",
    type: "Nagpur · Internship",
    description: "Supported the full intern lifecycle — recruitment, screening, onboarding, and offboarding. Maintained and audited confidential records and HR database entries, ensuring data accuracy and compliance."
  },
  {
    role: "Event Management Intern & Graphic Designer",
    company: "Bodhi Tree",
    duration: "Sep 2024 – Oct 2024",
    type: "Lucknow · Internship",
    description: "Led end-to-end planning and execution of the 'Youth Mental Health Conclave' for the region's second-best counseling center. Managed logistics, speaker coordination, media outreach, and all event collateral design."
  },
  {
    role: "Graphic Designer & Event Coordinator",
    company: "Let Mind Speak",
    duration: "Aug 2024 – Oct 2024",
    type: "Lucknow · Internship",
    description: "Designed graphics for the 'Know Your Emotions' mental health campaign and coordinated a talk session at Amity University on the practical aspects of being a psychologist. Awarded Certificate of Appreciation."
  },
  {
    role: "Freelance Graphic Designer",
    company: "Samagra Foundation",
    duration: "Aug 2024 – Oct 2024",
    type: "Lucknow",
    description: "Created posters, banners, and social visuals for the foundation's Instagram and contributed to the 'Go for Gomti' environmental campaign, helping drive community awareness and online participation."
  }
];

const Experience = () => {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Professional <span className="text-gradient">Experience</span>
        </motion.h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div 
              className="timeline-item"
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div className="timeline-dot">
                <Briefcase size={16} />
              </div>
              
              <div className="timeline-content glass-card">
                <div className="exp-header">
                  <h3 className="role">{exp.role}</h3>
                  <span className="duration">
                    <Calendar size={14} /> {exp.duration}
                  </span>
                </div>
                
                <h4 className="company">{exp.company} <span className="type">• {exp.type}</span></h4>
                
                <p className="description">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
