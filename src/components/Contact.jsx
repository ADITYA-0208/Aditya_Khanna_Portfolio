import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub as Github, FiLinkedin as Linkedin, FiMail as Mail } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" style={{ padding: '100px 0 50px 0', minHeight: 'auto' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}
        >
          <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>Let's <span className="text-gradient">Connect.</span></h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2.5rem' }}>
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <a href="mailto:adityavardhankhanna@gmail.com" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.2rem', marginBottom: '4rem' }}>
            Say Hello
          </a>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
            <a href="https://github.com/ADITYA-0208" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseOver={e => e.currentTarget.style.color = 'white'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <Github size={28} />
            </a>
            <a href="mailto:adityavardhankhanna@gmail.com" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseOver={e => e.currentTarget.style.color = 'white'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <Mail size={28} />
            </a>
          </div>
          
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem' }}>
            <p>Designed & Built by Aditya Khanna</p>
            <p style={{ marginTop: '0.5rem' }}>© {new Date().getFullYear()} All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
