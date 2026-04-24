// ============================================================
// src/components/Footer/Footer.jsx
// Minimal footer with social links and copyright
// ============================================================

import { motion } from "framer-motion";
import { Link } from "react-scroll";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", icon: "GH", href: "https://github.com" },
    { label: "LinkedIn", icon: "LI", href: "https://linkedin.com" },
    { label: "Email", icon: "✉", href: "mailto:labeebm23@gmail.com" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          {/* Back to top */}
          <Link
            to="home"
            smooth={true}
            duration={800}
            className="footer-logo"
          >
            ML<span>.</span>
          </Link>

          {/* Social links */}
          <div className="footer-socials">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                className="footer-social"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3 }}
                title={s.label}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="footer-copy">
            © {year} Mohamed Labeeb M — Built with React & ❤️
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
