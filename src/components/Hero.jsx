import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight as ArrowRight, FiGithub as Github, FiLinkedin as Linkedin, FiMail as Mail } from 'react-icons/fi';
import { Typewriter } from 'react-simple-typewriter';

const Hero = () => {
  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: 500, fontSize: '1.2rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Hello, I'm Aditya Khanna</h2>
          <h1 className="heading-xl" style={{ marginBottom: '1.5rem', minHeight: '180px' }}>
            I build <br />
            <span className="text-gradient">
              <Typewriter
                words={['scalable systems.', 'dynamic interfaces.', 'secure backends.', 'digital experiences.']}
                loop={true}
                cursor
                cursorStyle='_'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h1>
          <p style={{ maxWidth: '600px', fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.8 }}>
            A passionate engineer building scalable systems and dynamic interfaces. Currently studying at JIIT, Noida.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              View My Work <ArrowRight size={20} />
            </a>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://github.com/ADITYA-0208" target="_blank" rel="noreferrer" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                <Github size={24} />
              </a>
              <a href="mailto:adityavardhankhanna@gmail.com" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                <Mail size={24} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', opacity: 0.5 }}
      >
        <div style={{ width: '30px', height: '50px', border: '2px solid white', borderRadius: '15px', display: 'flex', justifyContent: 'center', paddingTop: '10px' }}>
          <div style={{ width: '4px', height: '8px', background: 'white', borderRadius: '2px' }} />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
