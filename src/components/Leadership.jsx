import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, BookOpen, PenTool } from 'lucide-react';
import './Leadership.css';

const leadershipRoles = [
  {
    title: "POSH Committee Co-Opted Member",
    org: "Amity University",
    duration: "Apr 2025 – Present",
    icon: <Users />
  },
  {
    title: "Student Coordinator, AI Club",
    org: "Amity University",
    duration: "Aug 2025 – Apr 2026",
    icon: <Target /> // Note: Need to import Target if used, let's just stick to the imports we have
  },
  {
    title: "Vice President, Unnati Community Service Club",
    org: "Amity University",
    duration: "Jul 2024 – Apr 2025",
    icon: <Award />
  },
  {
    title: "Editorial Head & Gender Champion",
    org: "Aasha Club, Amity University",
    duration: "Feb 2024 – Apr 2026",
    icon: <PenTool />
  },
  {
    title: "Content Writer, Unnati Club",
    org: "Amity University",
    duration: "Dec 2023 – Apr 2024",
    icon: <BookOpen />
  }
];

// Re-importing Target since it wasn't imported above
import { Target } from 'lucide-react';

const Leadership = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section className="section leadership-section" id="leadership">
      <div className="container">
        <motion.div 
          className="leadership-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Leadership & <span className="text-gradient">Volunteering</span>
          </h2>
          <p className="leadership-subtitle">
            A real differentiator: Mobilizing teams, advocating for mental health, and bridging technology with human behavior.
          </p>
        </motion.div>

        <motion.div 
          className="leadership-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {leadershipRoles.map((role, idx) => (
            <motion.div key={idx} className="leadership-card glass-card" variants={itemVariants}>
              <div className="card-icon">{role.icon}</div>
              <div className="card-content">
                <h3>{role.title}</h3>
                <p className="org">{role.org}</p>
                <span className="duration">{role.duration}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Leadership;
