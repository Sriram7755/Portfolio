# 🌌 Sriram S - Immersive 3D Interactive Portfolio

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.1.6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL_3D-black?style=for-the-badge&logo=three.js&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.36.0-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)

Welcome to the official repository for **Sriram S**'s personal developer portfolio! This project is an **immersive, 3D interactive storytelling web application** designed to showcase software engineering expertise, AI/ML systems, full-stack microservices, competitive coding metrics, hackathon victories, and verified accreditations.

---

## 🚀 Live Overview & Positioning

- **Developer**: **Sriram S**
- **Primary Roles**: **Software Engineer | AI/ML Engineer | AWS Practitioner**
- **Education**: B.E. CSE (AI & ML) at **Sri Eshwar College of Engineering, Coimbatore** (CGPA: 8.19)
- **Tagline**: *"Building software systems that turn complex problems into useful products."*

---

## ✨ Features

- **🌌 3D Immersive WebGL Background (`ThreeCanvas.jsx`)**: Full-screen Three.js WebGL canvas featuring a floating particle starfield, spinning 3D Cyber Core, animated infinite 3D tech grid floor, glowing polyhedra, and scroll-driven camera path interpolation across 6 3D environment zones.
- **🌓 Power UI Theme Toggle**: Dark mode default with a clean Light mode toggle button, electric blue (`#2563eb`) to violet (`#a855f7`) brand gradients, and persistent `localStorage` theme state.
- **🛰️ Real-time Scroll HUD (`ProgressIndicator.jsx`)**: Fixed progress HUD displaying the active 3D world zone (`00 // ENTRANCE`, `01 // WORKSPACE`, `02 // TECH WORKSHOP`, `04 // PROJECT LAB`, etc.) with interactive step navigation pills.
- **⌛ Digital Preloader (`LoadingScreen.jsx`)**: Preloader screen with real-time percentage progress counter before fading into the 3D environment.
- **👤 Engineering About Section**: Highlights academic credentials (CGPA 8.19), core principles, and engineering focus areas (Java Backend, AI/ML Pipelines, Cloud).
- **🛠️ Categorized Tech Stack**: Skill cards categorized into Languages, Backend & Architecture, Frontend, AI/ML, Databases & Vector DBs, and Cloud/DevOps with interactive filter tabs.
- **💼 Work Experience Timeline**: Detailed timeline for **Better Tomorrow** (Full Stack Intern) and **Aptitude Guru HEM** (MLOps Intern).
- **💻 Editorial Project Showcase & Architecture Modal**: Interactive presentation for **MediQR**, **Recall_IQ**, **INAIVALAM**, and **Legal AI Assistant** with problem/solution/architecture modal popups and direct GitHub links.
- **📊 Competitive Coding Metrics**: Verified profile cards for **LeetCode** (330+ solved, 1531 max rating, rank 315k), **GeeksforGeeks** (300+ solved, institute rank 15/1200+), and **SkillRack** (1300+ solved).
- **🏆 Hackathon Victories & Honors**: Milestone cards for Agri-Hackathon 2026, NIT Trichy Ideathon 2026, Dr. Kalam Young Achiever Award 2025, PRASHIDI Expo 2025, and Freshathon 2025.
- **📜 Verified Certifications**: Accreditation cards for Oracle Agentic AI, Java with AI, Infosys Python, GFG Generative AI, and Google Drive verified credential links.
- **✉️ Web3Forms Direct Contact Form**: Integrated with Web3Forms API for message delivery with validation, submission states, and direct contact cards.

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
|---|---|
| **3D Graphics & Engine** | Three.js (WebGL, Cameras, Lights, Geometries, Particle Emitters) |
| **Frontend Core** | React 19, JavaScript (ES6+), HTML5 |
| **Styling & UI** | Power UI CSS Tokens, React Icons, Glassmorphism, Theme Variables |
| **Animations** | Framer Motion (Scroll reveals, Drawers, Modals), CSS Keyframes |
| **Build & Quality** | Vite 7, ESLint 9 |
| **Services & Form** | Web3Forms API Integration |
| **Containerization** | Docker (`dockerfile`) |

---

## 📂 Project Structure

```text
Portfolio/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Images, award assets, and SVG icons
│   ├── components/         # Modular Component Architecture
│   │   ├── 3d/             # WebGL 3D Scene Components
│   │   │   ├── ThreeCanvas.jsx   # Three.js 3D canvas & scroll camera controller
│   │   │   └── ThreeCanvas.css   # Fullscreen canvas styling
│   │   ├── ui/             # Global UI Overlays & HUD Controls
│   │   │   ├── LoadingScreen.jsx # Preloader screen
│   │   │   ├── ProgressIndicator.jsx # Scroll HUD zone indicator
│   │   │   └── ...
│   │   ├── About/          # Engineering bio & education card
│   │   ├── Achievements/   # Hackathon milestones & Kalam award
│   │   ├── Certificates/   # Verified certification cards
│   │   ├── CodingProfiles/ # LeetCode, GFG & SkillRack stats
│   │   ├── Contact/        # Web3Forms direct contact form
│   │   ├── Experience/     # Internship timeline
│   │   ├── Footer/         # Branding, links, back-to-top button
│   │   ├── Hero/           # 3D Cyber Core & primary CTAs
│   │   ├── MyWork/         # Editorial project showcase & detail modal
│   │   ├── Navbar/         # Floating header & light/dark theme toggle
│   │   ├── Skills/         # Categorized tech stack & filter tabs
│   │   └── Stats/          # Quick statistics counter strip
│   ├── data/
│   │   └── portfolioData.js# Single source of truth data store
│   ├── App.css             # Layout styling
│   ├── App.jsx             # Main App layout & storytelling assembly
│   ├── index.css           # Global theme variables & CSS design tokens
│   └── main.jsx            # React root mount point
├── dockerfile              # Docker deployment manifest
├── eslint.config.js        # ESLint code quality configuration
├── index.html              # HTML template with SEO meta tags & Google Fonts
├── package.json            # Dependencies & build scripts
└── vite.config.js          # Vite build config
```

---

## ⚙️ Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) (bundled with Node.js)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Sriram7755/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

---

## 🛠️ Build, Lint & Deployment

### Local Production Build

To run ESLint code quality checks:
```bash
npm run lint
```

To build the application for production deployment:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

### Docker Deployment

To build and run using Docker:
```bash
# Build the Docker image
docker build -t portfolio-app .

# Run the container on port 3000
docker run -p 3000:80 portfolio-app
```

---

## 🤝 Connect with Sriram S

- **Email**: [sriramsettu7755@gmail.com](mailto:sriramsettu7755@gmail.com)
- **Phone**: +91 6383422492
- **GitHub**: [@Sriram7755](https://github.com/Sriram7755)
- **LinkedIn**: [Sriram S](https://www.linkedin.com/in/sriram-s-a7382a329/)
- **LeetCode**: [Sriram_7755](https://leetcode.com/u/Sriram_7755/)
- **GeeksforGeeks**: [sriramsettu7755](https://www.geeksforgeeks.org/user/sriramsettu7755/)
- **Location**: Sri Eshwar College Of Engineering, Coimbatore

---

⭐️ *If you like this 3D portfolio project, feel free to give it a star on GitHub!*
