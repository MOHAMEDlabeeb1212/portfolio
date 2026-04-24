// ============================================================
// src/components/Projects/Projects.jsx
// Interactive projects grid with filter tabs, hover glow orb,
// and staggered Framer Motion entrance animations
// ============================================================

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { projects } from "../../data/portfolioData";
import "./Projects.css";

// Colour map: category → rgb tuple for CSS custom property
const colorMap = {
  "#00ff88": "0,255,136",
  "#00d4ff": "0,212,255",
  "#ff6b6b": "255,107,107",
  "#ffa500": "255,165,0",
};

// Filter categories
const filters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "iot", label: "IoT / Embedded" },
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);

  // Track mouse position for glow orb effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty("--mouse-x", `${x}%`);
    cardRef.current.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <motion.div
      ref={cardRef}
      className="project-card"
      style={{
        "--proj-color": project.color,
        "--proj-rgb": colorMap[project.color] || "0,212,255",
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      data-cursor-hover
    >
      <div className="card-header">
        <span className="card-icon">{project.icon}</span>
        <span className="card-number">0{project.id}</span>
      </div>

      <div className="card-title">{project.title}</div>
      <div className="card-subtitle">{project.subtitle}</div>
      <p className="card-description">{project.description}</p>

      <div className="card-tech">
        {project.tech.map((t) => (
          <span key={t} className="tech-tag">{t}</span>
        ))}
      </div>

      {/* Animated bottom border */}
      <div className="card-line" />
    </motion.div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="section projects" id="projects" ref={ref}>
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">// what I've built</p>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="projects-filters"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {filters.map((f) => (
            <button
              key={f.id}
              className={`filter-btn ${activeFilter === f.id ? "active" : ""}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Projects grid – AnimatePresence handles enter/exit */}
        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
