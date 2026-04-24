// ============================================================
// src/components/Loader/Loader.jsx
// Intro loading screen that plays once then unmounts
// ============================================================

import { motion, AnimatePresence } from "framer-motion";
import "./Loader.css";

const Loader = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          {/* Animated logo */}
          <motion.div
            className="loader-logo"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            ML
          </motion.div>

          {/* Glowing ring */}
          <motion.div
            className="loader-ring"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.3, opacity: [0, 0.6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Loading text */}
          <motion.p
            className="loader-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Initializing...
          </motion.p>

          {/* Progress bar */}
          <motion.div className="loader-bar-bg">
            <motion.div
              className="loader-bar-fill"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
