// ============================================================
// src/components/About/About.jsx
// About section with animated entrance and info badges
// ============================================================

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "../../data/portfolioData";
import "./About.css";
import profileImg from "../../assets/labeeb.jpg";

// Reusable animation config for scroll-triggered reveals
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  const badges = [
    { icon: "📍", label: "Location", value: personalInfo.location },
    { icon: "📧", label: "Email", value: personalInfo.email },
    { icon: "📱", label: "Phone", value: personalInfo.phone },
    { icon: "🌐", label: "Languages", value: "English · Malayalam · Tamil" },
  ];

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <p className="section-subtitle">// who I am</p>
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        <div className="about-grid">
          {/* Visual / avatar side */}
          <motion.div
            className="about-visual"
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <div className="about-avatar-wrapper">
              <div className="about-avatar-bg" />
              <img 
  src={profileImg} 
  alt="Labeeb" 
  className="about-avatar-img" 
/>
              <div className="about-accent" />
              <div className="about-accent" />
            </div>

            {/* Personal info badges */}
            <div className="about-badges">
              {badges.map((b, i) => (
                <motion.div
                  key={b.label}
                  className="about-badge"
                  custom={0.2 + i * 0.08}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                >
                  <span className="badge-icon">{b.icon}</span>
                  <div>
                    <div className="badge-label">{b.label}</div>
                    <div className="badge-value">{b.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            className="about-text"
            custom={0.2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <p className="about-description">
              I'm a <span className="about-highlight">Computer Science Engineering graduate</span> from SIMATS Deemed University, Chennai, with a
              passion for creating elegant digital experiences. My journey spans from
              crafting pixel-perfect frontend interfaces to building robust backend systems.
            </p>
            <p className="about-description">
              I've had the opportunity to work as a{" "}
              <span className="about-highlight">Front-End Developer Intern</span> at two companies,
              where I translated design visions into production-ready web applications using
              React.js and modern JavaScript. I thrive in collaborative environments and
              continuously push myself to learn emerging technologies.
            </p>
            <p className="about-description">
              Beyond web development, I enjoy tinkering with{" "}
              <span className="about-highlight">IoT systems and embedded hardware</span>, combining
              physical computing with software to solve real-world problems. I'm
              seeking an entry-level Software Engineer role to grow, contribute, and make an impact.
            </p>

            {/* Education callout */}
            <motion.div
              className="about-education"
              custom={0.4}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              <div className="edu-degree">{personalInfo.degree}</div>
              <div className="edu-uni">{personalInfo.university}</div>
              <div className="edu-cgpa">CGPA: {personalInfo.cgpa} / 10.0</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
