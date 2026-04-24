// ============================================================
// src/data/portfolioData.js
// Central data store – edit this file to update portfolio content
// ============================================================

export const personalInfo = {
  name: "Mohamed Labeeb M",
  title: "Full Stack Developer",
  taglines: [
    "Full Stack Developer",
    "React.js Enthusiast",
    "Node.js Engineer",
    "IoT Innovator",
    "Problem Solver",
  ],
  email: "labeebm23@gmail.com",
  phone: "+91 8606782425",
  location: "Kerala, India",
  bio: `A highly motivated Computer Science Engineering graduate with a strong foundation in full stack web development. Passionate about building scalable, efficient, and user-friendly applications that make a real difference.`,
  cgpa: "7.9",
  university: "Saveetha Institute of Medical and Technical Sciences (SIMATS)",
  degree: "B.E. in Computer Science Engineering",
};

export const skills = {
  languages: ["C", "C++", "Java", "Python", "JavaScript"],
  frontend: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design"],
  backend: ["Node.js", "RESTful APIs", "Java Backend"],
  databases: ["MySQL", "MongoDB"],
  tools: ["Git", "GitHub", "Visual Studio Code"],
  concepts: ["Data Structures", "OOP", "DBMS", "Operating Systems"],
};

export const projects = [
  {
    id: 1,
    title: "Smart Medicine Reminder",
    subtitle: "Web Application",
    description:
      "A web-based system enabling users to schedule and receive timely medication reminders. Features a user-friendly interface with backend integration for efficient data handling.",
    tech: ["React.js", "Node.js", "MySQL", "REST API"],
    icon: "💊",
    color: "#00ff88",
    category: "fullstack",
  },
  {
    id: 2,
    title: "REONA Brand Website",
    subtitle: "Frontend Development",
    description:
      "Responsive, visually appealing website for a mop brand emphasizing modern UI/UX design and smooth animations. Focused on frontend excellence to enhance user engagement.",
    tech: ["HTML5", "CSS3", "JavaScript", "Animations"],
    icon: "🌐",
    color: "#00d4ff",
    category: "frontend",
  },
  {
    id: 3,
    title: "Laser Distance IoT System",
    subtitle: "IoT + Embedded",
    description:
      "IoT-based distance measurement system using ESP32 and ToF sensors for accurate real-time readings. Focused on hardware-software integration and efficient sensor data processing.",
    tech: ["ESP32", "IoT", "C++", "Sensors"],
    icon: "📡",
    color: "#ff6b6b",
    category: "iot",
  },
  {
    id: 4,
    title: "Touchless Doorbell System",
    subtitle: "Embedded Systems",
    description:
      "Smart embedded system using proximity sensors to detect human presence and trigger alerts, minimizing physical contact and improving hygiene in public spaces.",
    tech: ["Sensors", "Embedded C", "ESP32", "Hardware"],
    icon: "🔔",
    color: "#ffa500",
    category: "iot",
  },
];

export const experience = [
  {
    id: 1,
    role: "Front-End Developer Intern",
    company: "Reona International",
    location: "Kottakal, Kerala",
    duration: "3 Months",
    type: "Internship",
    points: [
      "Designed and developed responsive, interactive UIs using HTML, CSS, JavaScript, and React.js.",
      "Translated UI/UX designs into fully functional web pages with attention to performance.",
      "Collaborated with team members to enhance application efficiency and user experience.",
      "Gained exposure to real-world development practices and version control systems.",
    ],
  },
  {
    id: 2,
    role: "Front-End Developer Intern",
    company: "Micro IT (Micro Information Technology Services)",
    location: "Remote",
    duration: "3 Months",
    type: "Internship",
    points: [
      "Built dynamic, adaptive user interfaces using HTML, CSS, JavaScript, and React.js.",
      "Transformed design mockups into fully functional web pages with strong focus on usability.",
      "Applied modern frontend techniques to improve layout, responsiveness, and visual consistency.",
      "Identified bugs and enhanced overall application performance within structured workflows.",
    ],
  },
];

export const certifications = [
  {
    title: "Oracle Certified Professional",
    subtitle: "Java SE 17 Developer",
    issuer: "Oracle",
    icon: "☕",
    color: "#f89820",
  },
  {
    title: "Front-End Developer",
    subtitle: "Internship Certificate",
    issuer: "Reona International",
    icon: "🌐",
    color: "#00d4ff",
  },
  {
    title: "Front-End Developer",
    subtitle: "Internship Certificate",
    issuer: "Micro IT",
    icon: "💻",
    color: "#00ff88",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
