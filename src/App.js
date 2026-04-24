// ============================================================
// src/App.js
// Root component – orchestrates sections, loader, cursor, and
// the global noise texture overlay
// ============================================================

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Global styles
import "./styles/globals.css";

// Layout & UI components
import Cursor from "./components/Cursor/Cursor";
import Loader from "./components/Loader/Loader";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

// Page sections
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";

function App() {
  // Control intro loader visibility (shows for 2s then exits)
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Film-grain noise texture overlay (purely decorative) */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom animated cursor – hidden on touch devices */}
      <Cursor />

      {/* Intro loading screen */}
      <Loader isLoading={isLoading} />

      {/* Main site – fades in after loader exits */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isLoading ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        {/* Fixed top navigation */}
        <Navbar />

        {/* Page sections in scroll order */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </>
  );
}

export default App;
