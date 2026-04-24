<<<<<<< HEAD
# Mohamed Labeeb M — Personal Portfolio

A **futuristic, animation-heavy** personal portfolio built with React.js, featuring:

- 🌌 Canvas particle network background
- 🖱️ Custom animated cursor with glow & trailing ring
- ⚡ Framer Motion scroll-triggered animations throughout
- 🎭 Intro loader screen
- 📊 Animated skill progress bars
- 🗂️ Filterable project cards with mouse-tracking glow orbs
- ⏱ Animated experience timeline
- 📬 Contact form (ready for EmailJS integration)
- 📱 Fully responsive (mobile / tablet / desktop)
- 🎨 Dark cyberpunk aesthetic with Orbitron + Rajdhani fonts

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- npm ≥ 8

### Installation

```bash
# 1. Open this folder in VS Code
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

Your portfolio opens at **http://localhost:3000** 🎉

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── index.html              # HTML shell with Google Fonts
├── src/
│   ├── data/
│   │   └── portfolioData.js    # ✏️  EDIT THIS to update content
│   ├── styles/
│   │   └── globals.css         # CSS variables, utilities, base styles
│   ├── components/
│   │   ├── Cursor/             # Custom animated cursor
│   │   ├── Loader/             # Intro loading screen
│   │   ├── Navbar/             # Fixed nav with scroll progress bar
│   │   ├── Hero/               # Landing section + particle canvas
│   │   ├── About/              # Bio, education, info badges
│   │   ├── Skills/             # Tech category cards + proficiency bars
│   │   ├── Projects/           # Filterable project cards
│   │   ├── Experience/         # Timeline + certifications
│   │   ├── Contact/            # Form + contact links
│   │   └── Footer/             # Footer with socials
│   ├── App.js                  # Root component
│   └── index.js                # React entry point
└── package.json
```

---

## ✏️ Customising Content

All portfolio content lives in **`src/data/portfolioData.js`**. Edit:

| Export | What it controls |
|---|---|
| `personalInfo` | Name, email, phone, bio, CGPA |
| `skills` | All skill categories and items |
| `projects` | Project cards (title, description, tech, color) |
| `experience` | Work history and bullet points |
| `certifications` | Certificates displayed below experience |
| `navLinks` | Navigation menu items |

---

## 📧 Enabling Real Contact Form Email

1. Sign up at [emailjs.com](https://emailjs.com) (free tier available)
2. Create a service, template, and get your public key
3. Open `src/components/Contact/Contact.jsx`
4. Follow the commented instructions to uncomment and fill in your IDs

---

## 🏗️ Build for Production

```bash
npm run build
```

Outputs optimised static files to `/build`. Deploy to **Netlify**, **Vercel**, or **GitHub Pages**.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Framer Motion | Scroll animations, transitions |
| react-type-animation | Typing effect in Hero |
| react-scroll | Smooth scroll navigation |
| react-intersection-observer | Trigger animations on scroll |
| react-icons | Icon set |

---

## 📄 License

Feel free to use and adapt for your own portfolio. Credit appreciated!
=======
# portfolio
>>>>>>> a0860d38db339d9b826dca0b086450df1800d4c7
