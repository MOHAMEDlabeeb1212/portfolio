// ============================================================
// src/components/Experience/Experience.jsx
// Timeline-based experience + certifications with scroll animations
// ============================================================

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { experience, certifications } from "../../data/portfolioData";
import "./Experience.css";

const certColorMap = {
  "#f89820": "248,152,32",
  "#00d4ff": "0,212,255",
  "#00ff88": "0,255,136",
};

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="section experience" id="experience" ref={ref}>
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">// where I've worked</p>
          <h2 className="section-title">
            Work <span>Experience</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        {/* Timeline */}
        <div className="timeline">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.2, duration: 0.7, ease: "easeOut" }}
            >
              {/* Node */}
              <div className="timeline-dot" />

              {/* Content card */}
              <div className="timeline-card">
                <div className="exp-role">{exp.role}</div>

                <div className="exp-meta">
                  <span className="exp-company">{exp.company}</span>
                  <span className="exp-location">📍 {exp.location}</span>
                  <span className="exp-duration">⏱ {exp.duration}</span>
                  <span className="exp-type">{exp.type}</span>
                </div>

                <ul className="exp-points">
                  {exp.points.map((pt, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.2 + j * 0.06 }}
                    >
                      {pt}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <p className="section-subtitle" style={{ marginTop: 0 }}>
            // certifications
          </p>

          <div className="certs-grid">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                className="cert-card"
                style={{
                  "--cert-color": cert.color,
                  "--cert-rgb": certColorMap[cert.color] || "0,212,255",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                data-cursor-hover
              >
                <span className="cert-icon">{cert.icon}</span>
                <div>
                  <div className="cert-title">{cert.title}</div>
                  <div className="cert-title" style={{ color: cert.color, fontSize: "0.82rem" }}>
                    {cert.subtitle}
                  </div>
                  <div className="cert-issuer">{cert.issuer}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
