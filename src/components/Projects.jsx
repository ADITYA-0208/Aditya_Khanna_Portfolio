import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub as Github, FiExternalLink as ExternalLink } from 'react-icons/fi';
import SpotlightCard from './SpotlightCard';

const projects = [
  {
    title: "BillCraft (Billing Management System)",
    tech: "Spring Boot, Java, React.js, MySQL, AWS S3",
    date: "Mar - May 2025",
    link: "https://github.com/ADITYA-0208",
    points: [
      "Architected a comprehensive full-stack billing management solution, engineering four mission-critical modules using Spring Boot and MySQL.",
      "Implemented enterprise-grade security protocols featuring JWT-based authentication and granular role-based access control (RBAC).",
      "Engineered 15+ high-performance RESTful APIs integrating real-time AWS S3 file uploads, consistently achieving over 95% system reliability.",
      "Designed and optimized highly normalized SQL database schemas, ensuring absolute data integrity and sub-second query performance."
    ]
  },
  {
    title: "LaggOut - Video Calling Chat App",
    tech: "Node.js, MongoDB, React, JWT",
    date: "May - July 2025",
    link: "https://github.com/ADITYA-0208",
    points: [
      "Developed a highly secure video calling and chat backend architecture utilizing Node.js, MongoDB, and robust JWT-based authentication.",
      "Engineered sophisticated onboarding flows, real-time user discovery, and robust friend request pipelines backed by Mongoose schemas.",
      "Architected a modular, scalable system design with highly decoupled RESTful routes and production-ready static file delivery mechanisms.",
      "Successfully orchestrated end-to-end deployment, leveraging Vercel for the React frontend and Render for scalable backend operations."
    ]
  },
  {
    title: "Jarvis AI Desktop Assistant",
    tech: "Python, Tkinter, SpeechRecognition, Pyttsx3",
    date: "Recent",
    link: "https://github.com/ADITYA-0208/Jarvis-Project",
    points: [
      "Developed an intelligent, voice-controlled desktop AI assistant featuring a fully custom Iron Man-themed graphical user interface built with Python and Tkinter.",
      "Integrated advanced offline AI capabilities for natural language processing, automated web scraping, and system-level automation.",
      "Engineered a sophisticated local client-server chat application enabling real-time, bi-directional communication with the AI core.",
      "Leveraged Python's advanced ecosystem to deliver a seamless, interactive auditory and visual user experience."
    ]
  },
  {
    title: "Plane Lite Backend Service",
    tech: "Go, C++, Dart, CMake",
    date: "Recent",
    link: "https://github.com/ADITYA-0208/plane_lite",
    points: [
      "Architected a robust, high-performance backend infrastructure utilizing Go and C++ for scalable enterprise deployments.",
      "Engineered complex system integrations using CMake and Shell scripting to streamline the automated deployment pipeline.",
      "Integrated cross-platform compatibility features leveraging Dart for seamless, high-speed frontend communication.",
      "Designed the core backend architecture to strictly enforce scalable and maintainable code practices across multiple languages."
    ]
  }
];

const Projects = () => {
  return (
    <section id="projects" style={{ padding: '100px 0' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <h2 className="heading-lg" style={{ marginBottom: 0 }}>Featured <span className="text-gradient">Projects.</span></h2>
            <a href="https://github.com/ADITYA-0208" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
              View All Github <ExternalLink size={16} />
            </a>
          </div>
          
          <div className="grid-2">
            {projects.map((project, index) => (
              <SpotlightCard 
                key={index}
                delay={index * 0.15}
                style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', height: '100%', borderRadius: '16px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-primary)', paddingRight: '1rem' }}>{project.title}</h3>
                  <a href={project.link} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>
                    <Github size={24} />
                  </a>
                </div>
                
                <div style={{ color: 'var(--accent)', fontSize: '0.9rem', marginBottom: '1.5rem', fontFamily: 'monospace' }}>
                  {project.tech}
                </div>
                
                <ul style={{ listStylePosition: 'outside', marginLeft: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1 }}>
                  {project.points.map((point, i) => (
                    <li key={i} style={{ lineHeight: 1.6, fontSize: '0.95rem' }}>{point}</li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
