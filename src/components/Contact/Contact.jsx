// ============================================================
// src/components/Contact/Contact.jsx
// Contact section with animated form and info links.
// NOTE: To enable real email delivery, sign up at emailjs.com
// and replace SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY below.
// ============================================================

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "../../data/portfolioData";
import "./Contact.css";

const Contact = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    /*
     * To wire up real email sending via EmailJS:
     * 1. npm install emailjs-com
     * 2. import emailjs from 'emailjs-com';
     * 3. Uncomment below and fill in your IDs:
     *
     * try {
     *   await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY');
     *   setStatus('success');
     * } catch { setStatus('error'); }
     */

    // Demo: simulate network delay
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  const contactLinks = [
    { icon: "📧", label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: "📱", label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: "📍", label: "Location", value: personalInfo.location, href: "#" },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "linkedin.com/in/labeebm",
      href: "https://linkedin.com",
    },
  ];

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">// let's talk</p>
          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>
          <div className="section-line" />
        </motion.div>

        <div className="contact-grid">
          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <h3 className="contact-info-heading">
              Open to <span>opportunities</span>
            </h3>
            <p className="contact-info-text">
              I'm actively seeking entry-level Software Engineer roles. Whether you have
              a project in mind, a job opening, or just want to say hi — my inbox is
              always open.
            </p>

            <div className="contact-links">
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="contact-link-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.09 }}
                  target={link.href.startsWith("http") ? "_blank" : "_self"}
                  rel="noreferrer"
                >
                  <span className="contact-link-icon">{link.icon}</span>
                  <div>
                    <span className="contact-link-label">{link.label}</span>
                    <span className="contact-link-value">{link.value}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form side */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                className="form-input"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-textarea"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                required
              />
            </div>

            <button
              type="submit"
              className="form-submit"
              disabled={status === "loading"}
            >
              <span>
                {status === "loading"
                  ? "Sending..."
                  : status === "success"
                  ? "✓ Message Sent!"
                  : status === "error"
                  ? "Error – Try Again"
                  : "Send Message →"}
              </span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
