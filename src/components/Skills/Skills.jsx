// ============================================================
// src/components/Skills/Skills.jsx
// Animated skill categories with pill tags and proficiency bars
// ============================================================

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "../../data/portfolioData";
import "./Skills.css";

// Skill categories with metadata
const categories = [
  {
    name: "Languages",
    icon: "⌨️",
    items: skills.languages,
    color: "#00d4ff",
    rgb: "0,212,255",
  },
  {
    name: "Frontend",
    icon: "🎨",
    items: skills.frontend,
    color: "#00ff88",
    rgb: "0,255,136",
  },
  {
    name: "Backend",
    icon: "⚙️",
    items: skills.backend,
    color: "#ffa500",
    rgb: "255,165,0",
  },
  {
    name: "Databases",
    icon: "🗄️",
    items: skills.databases,
    color: "#ff6b6b",
    rgb: "255,107,107",
  },
  {
    name: "Tools & Platforms",
    icon: "🛠️",
    items: skills.tools,
    color: "#c084fc",
    rgb: "192,132,252",
  },
  {
    name: "Core Concepts",
    icon: "🧠",
    items: skills.concepts,
    color: "#00d4ff",
    rgb: "0,212,255",
  },
];

// Key proficiency levels for bar chart visualization
const proficiencies = [
  { name: "React.js", pct: 85 },
  { name: "JavaScript", pct: 82 },
  { name: "HTML5 / CSS3", pct: 90 },
  { name: "Node.js", pct: 70 },
  { name: "Python", pct: 72 },
  { name: "Java", pct: 78 },
  { name: "MySQL", pct: 68 },
  { name: "Git & GitHub", pct: 80 },
];

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section className="section skills" id="skills" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">// what I work with</p>
          <h2 className="section-title">
            Technical <span>Skills</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        {/* Category grid */}
        <div className="skills-grid">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              className="skill-category"
              style={{ "--cat-color": cat.color, "--cat-rgb": cat.rgb }}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              data-cursor-hover
            >
              <div className="category-header">
                <div className="category-icon">{cat.icon}</div>
                <span className="category-name">{cat.name}</span>
              </div>
              <div className="skill-pills">
                {cat.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency bars */}
        <div className="skills-proficiency">
          <h3>Proficiency Overview</h3>
          <div className="proficiency-list">
            {proficiencies.map((p, i) => (
              <motion.div
                key={p.name}
                className="prof-item"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.07, duration: 0.5 }}
              >
                <div className="prof-header">
                  <span className="prof-name">{p.name}</span>
                  <span className="prof-pct">{p.pct}%</span>
                </div>
                <div className="prof-bar-bg">
                  <motion.div
                    className="prof-bar-fill"
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.07, duration: 0.9, ease: "easeOut" }}
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
