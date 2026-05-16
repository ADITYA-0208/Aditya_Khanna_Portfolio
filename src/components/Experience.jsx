import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from './SpotlightCard';

const experiences = [
  {
    role: "Mobile Developer Intern",
    company: "Grexa AI, Navi Mumbai",
    date: "Recent",
    points: [
      "Engineered high-performance Android applications using Flutter and Dart, prioritizing seamless user interfaces and optimal user experiences.",
      "Architected robust state management solutions utilizing Riverpod, significantly enhancing application scalability and maintainability.",
      "Seamlessly integrated complex REST APIs via Dio, encompassing rigorous testing frameworks for robust data fetching and UI rendering.",
      "Spearheaded application architecture optimizations, advanced debugging, and comprehensive performance tuning across diverse UI screens.",
      "Fostered cross-functional collaboration with backend and AI engineering teams to guarantee uninterrupted data flow and rapid feature deployment."
    ]
  },
  {
    role: "Web Development Intern",
    company: "Innotical Solutions Pvt. Ltd., Noida",
    date: "Previous",
    points: [
      "Pioneered robust portal development within the US healthcare insurance sector, delivering tailored solutions for brokers, providers, and end-users.",
      "Leveraged a modern tech stack encompassing Java, Spring Boot, and React to architect scalable RESTful APIs and maintain mission-critical portals.",
      "Collaborated extensively across multi-disciplinary teams to aggregate, process, and validate complex data streams from disparate sources.",
      "Drove the development and seamless integration of core functionalities, directly elevating system performance and the overall user experience."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" style={{ padding: '100px 0' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg">Work <span className="text-gradient">Experience.</span></h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {experiences.map((exp, index) => (
              <SpotlightCard
                key={index}
                delay={index * 0.2}
                style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>{exp.role}</h3>
                    <p style={{ color: 'var(--accent)', fontSize: '1.1rem', marginTop: '0.2rem' }}>{exp.company}</p>
                  </div>
                </div>

                <ul style={{ listStylePosition: 'outside', marginLeft: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
                  {exp.points.map((point, i) => (
                    <li key={i} style={{ lineHeight: 1.6 }}>{point}</li>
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

export default Experience;
