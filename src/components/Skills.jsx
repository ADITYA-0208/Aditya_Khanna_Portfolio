import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  "C++", "Java", "JavaScript", "React.js", "Spring Boot", 
  "Dart", "Flutter", "MySQL", "Node.js", "MongoDB", "AWS", "Go", "Python"
];

// Double the skills array to create a seamless loop
const duplicatedSkills = [...skills, ...skills, ...skills];

const Skills = () => {
  return (
    <section id="skills" style={{ padding: '60px 0', minHeight: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'transparent', overflow: 'hidden' }}>
      <div style={{ position: 'relative', width: '100vw', display: 'flex' }}>
        <motion.div
          animate={{ x: [0, -1035] }} // Adjust based on content width, approx 150px per item
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          style={{ display: 'flex', whiteSpace: 'nowrap' }}
        >
          {duplicatedSkills.map((skill, index) => (
            <div key={index} style={{ 
              padding: '1rem 3rem', 
              fontSize: '1.5rem',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.4)',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              transition: 'color 0.3s ease',
              display: 'inline-block'
            }}
            onMouseOver={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.9)'}
            onMouseOut={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.4)'}
            >
              {skill}
            </div>
          ))}
        </motion.div>
        
        {/* Gradients to fade edges */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100px',
          height: '100%',
          background: 'linear-gradient(to right, var(--bg-color), transparent)',
          zIndex: 2,
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '100px',
          height: '100%',
          background: 'linear-gradient(to left, var(--bg-color), transparent)',
          zIndex: 2,
          pointerEvents: 'none'
        }} />
      </div>
    </section>
  );
};

export default Skills;
