import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: '90%',
        maxWidth: '1200px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        background: 'rgba(5, 5, 5, 0.7)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '100px',
      }}
    >
      <div style={{ fontWeight: '700', fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
        Aditya Khanna<span style={{ color: '#71717a' }}>.</span>
      </div>
      
      <div style={{ display: 'flex', gap: '2rem', display: window.innerWidth < 768 ? 'none' : 'flex' }}>
        <a href="#about" className="nav-link">About</a>
        <a href="#experience" className="nav-link">Experience</a>
        <a href="#projects" className="nav-link">Projects</a>
      </div>

      <a href="#contact" className="btn btn-outline" style={{ borderRadius: '100px', padding: '8px 20px' }}>
        Let's Talk
      </a>
    </motion.nav>
  );
};

export default Navbar;
