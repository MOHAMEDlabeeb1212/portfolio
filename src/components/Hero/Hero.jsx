// ============================================================
// src/components/Hero/Hero.jsx
// Landing hero with particle background, glitch name,
// typing animation, animated stats, and scroll indicator
// ============================================================

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { personalInfo } from "../../data/portfolioData";
import ParticleBackground from "./ParticleBackground";
import "./Hero.css";

// Stagger container for child animations
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

// Build TypeAnimation sequence from taglines array
const buildTypeSequence = (taglines) => {
  return taglines.flatMap((t) => [t, 2000]);
};

const Hero = () => {
  const stats = [
    { number: "7.9", label: "CGPA" },
    { number: "6+", label: "Months Exp" },
    { number: "4+", label: "Projects" },
    { number: "3+", label: "Certifications" },
  ];

  return (
    <section className="hero" id="home">
      {/* Animated particle network canvas */}
      <ParticleBackground />

      {/* Decorative rotating ring (desktop) */}
      <div className="hero-corner">
        <span className="hero-corner-dot" />
      </div>

      <div className="hero-content">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Pre-title */}
          <motion.p className="hero-pretitle" variants={itemVariants}>
            Hello, World!
          </motion.p>

          {/* Name with outline effect on last name */}
          <motion.h1 className="hero-name" variants={itemVariants}>
            <span className="first-name">Mohamed</span>
            <span className="last-name">Labeeb</span>
          </motion.h1>

          {/* Typing animation subtitle */}
          <motion.div className="hero-subtitle" variants={itemVariants}>
            <TypeAnimation
              sequence={buildTypeSequence(personalInfo.taglines)}
              speed={50}
              deletionSpeed={70}
              repeat={Infinity}
              cursor={true}
            />
          </motion.div>

          {/* Short bio */}
          <motion.p className="hero-bio" variants={itemVariants}>
            {personalInfo.bio}
          </motion.p>

          {/* CTA buttons */}
          <motion.div className="hero-cta" variants={itemVariants}>
            <Link
              to="projects"
              smooth={true}
              offset={-72}
              duration={700}
              className="btn-primary"
            >
              <span>View Projects</span>
              <span>→</span>
            </Link>
            <Link
              to="contact"
              smooth={true}
              offset={-72}
              duration={700}
              className="btn-secondary"
            >
              <span>Get In Touch</span>
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div className="hero-stats" variants={itemVariants}>
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="stat-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
              >
                <span className="stat-number">{s.number}</span>
                <span className="stat-label">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div className="scroll-line" />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
