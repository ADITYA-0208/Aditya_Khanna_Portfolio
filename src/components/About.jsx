import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" style={{ padding: '100px 0' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg">About <span className="text-gradient">Me.</span></h2>
          
          <div className="grid-2">
            <div style={{ paddingRight: '2rem' }}>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                I am a B.Tech Computer Science student at Jaypee Institute of Information Technology (2022-2026), passionate about creating efficient and scalable digital solutions.
              </p>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.8 }}>
                With a strong foundation in both web and mobile development, I enjoy bridging the gap between elegant user interfaces and robust backend architectures.
              </p>
              
              <div className="glass" style={{ padding: '2rem', marginTop: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Education</h3>
                <p style={{ color: 'var(--accent)', fontWeight: 500, marginBottom: '0.5rem' }}>B.Tech., Computer Science</p>
                <p style={{ color: 'var(--text-secondary)' }}>Jaypee Institute of Information Technology | 2022 - 2026</p>
              </div>
            </div>
            
            <div>
              <div className="glass" style={{ padding: '2.5rem', height: '100%' }}>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontWeight: 600 }}>Key Achievements</h3>
                <ul style={{ listStylePosition: 'outside', marginLeft: '1rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem' }}>
                  <li>Pupil @ CodeForces (1200+ Rating)</li>
                  <li>Solved 1500+ problems on LeetCode</li>
                  <li>Earned 8 badges on LeetCode</li>
                  <li>Flipr Hackathon Participant</li>
                  <li>AWS Certified Professional</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
