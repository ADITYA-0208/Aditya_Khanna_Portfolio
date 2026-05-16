import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Background from './components/Background';
import CustomCursor from './components/CustomCursor';
import Skills from './components/Skills';

function App() {
  return (
    <>
      <CustomCursor />
      <Background />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
      <main>
        <Hero />
        <Skills />
        <About />
        <Experience />
        <Projects />
      </main>
      <Contact />
      </div>
    </>
  );
}

export default App;
