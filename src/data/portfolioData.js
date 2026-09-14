// Portfolio Data Store for Sriram S

export const personalDetails = {
  name: "SRIRAM S",
  primaryRoles: ["Software Engineer", "AI/ML Engineer", "AWS / Cloud Practitioner"],
  headline: "Building software systems that turn complex problems into useful products.",
  subheadline:
    "B.E. CSE (AI&ML) student focused on Java backend development, full-stack engineering, machine learning, and cloud technologies.",
  education: {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.E. Computer Science & Engineering (AI & ML)",
    cgpa: "8.19",
    status: "Undergraduate Student",
  },
  resumeLink: "https://drive.google.com/drive/folders/1XJbHzJlP9rC2C3cH0yQykbCMNrMiKYdN",
  socials: {
    linkedin: "https://www.linkedin.com/in/sriram-s-a7382a329/",
    github: "https://github.com/Sriram7755",
    leetcode: "https://leetcode.com/u/Sriram_7755/",
    gfg: "https://www.geeksforgeeks.org/user/sriramsettu7755/",
  },
  contact: {
    email: "sriramsettu7755@gmail.com",
    phone: "+91 6383422492",
    location: "Sri Eshwar College Of Engineering, Coimbatore",
    web3formsKey: "c9b11431-7233-46f9-ae5b-126662d6c4f4",
  },
};

export const quickStats = [
  { label: "LeetCode Solved", value: "330+", subtext: "1531 Max Rating" },
  { label: "GFG Solved", value: "300+", subtext: "Institute Rank 15 / 1200+" },
  { label: "SkillRack Solved", value: "1300+", subtext: "Algorithmic Challenges" },
  { label: "Internships", value: "2", subtext: "Full Stack & MLOps" },
  { label: "Core Projects", value: "4", subtext: "Production Architectures" },
];

export const skillCategories = [
  {
    category: "Languages",
    skills: ["Java", "Python", "JavaScript", "C", "C++", "HTML5", "CSS3"],
  },
  {
    category: "Backend & Architecture",
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Hibernate",
      "JPA",
      "Flask",
      "FastAPI",
      "REST APIs",
      "Microservices",
      "JWT Authentication",
    ],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Framer Motion", "Responsive Design", "Modern UI/UX"],
  },
  {
    category: "AI / ML",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Supervised Learning",
      "Unsupervised Learning",
      "Deep Learning",
      "Neural Networks",
      "NLP",
      "Transformers",
      "RAG",
      "LangChain",
      "LangGraph",
    ],
  },
  {
    category: "Databases & Vector DBs",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "ChromaDB", "Firebase"],
  },
  {
    category: "Cloud, MLOps & Tools",
    skills: [
      "AWS (Learning / Hands-on)",
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions",
      "MLflow",
      "Postman",
      "VS Code",
      "IntelliJ IDEA",
      "Render",
    ],
  },
];

export const experienceData = [
  {
    role: "Full Stack Development Intern",
    company: "Better Tomorrow",
    type: "Internship",
    skills: ["React.js", "JavaScript", "REST API", "MongoDB", "Full Stack Development", "Problem Solving"],
    points: [
      "Engineered dynamic user interfaces and modular web components using React.js and modern JavaScript.",
      "Integrated secure REST APIs with MongoDB database for efficient data retrieval and client state synchronization.",
      "Collaborated on full-stack architecture optimizations and bug resolution for live web applications.",
    ],
  },
  {
    role: "MLOps Intern",
    company: "Aptitude Guru HEM",
    type: "Internship",
    skills: ["Python", "Docker", "MLflow", "FastAPI", "Git", "GitHub Actions", "AWS", "ML Deployment"],
    points: [
      "Designed automated machine learning deployment pipelines utilizing FastAPI, Docker, and GitHub Actions.",
      "Tracked model experiments, hyperparameter configurations, and metrics using MLflow.",
      "Explored cloud infrastructure deployment on AWS and automated pipeline monitoring.",
    ],
  },
];

export const projectsData = [
  {
    id: "01",
    title: "MediQR",
    subtitle: "Containerized Pharmacy Platform with Predictive ML Pipelines",
    category: "Full Stack + ML & MLOps",
    tech: ["FastAPI", "React.js", "MySQL", "Scikit-learn", "Docker"],
    description:
      "Architected a containerized pharmacy platform deploying predictive demand forecasting and expiry-risk pipelines. Engineered a secure QR-based data retrieval system and role-based inventory workflows to optimize supply chain efficiency and patient compliance.",
    github: "https://github.com/Sriram7755",
    problem:
      "Pharmacies face significant losses from expired inventory and unpredictable medication demand, alongside inefficient patient record retrieval.",
    solution:
      "Built a unified platform with predictive ML models for demand forecasting, expiry risk classification, and instant QR-code medical record lookup.",
    architecture:
      "FastAPI REST backend connected to MySQL database & Scikit-learn inference engine, containerized via Docker and consumed by a modern React frontend.",
    outcome:
      "Demonstrated significant reduction in inventory waste prediction error and streamlined patient checkouts via QR scanning.",
  },
  {
    id: "02",
    title: "Recall_IQ",
    subtitle: "Automated LeetCode Solution Tracker & GitHub Sync Chrome Extension",
    category: "Chrome Extension + Full Stack",
    tech: ["JavaScript", "Manifest V3", "Spring Boot", "MongoDB", "GitHub"],
    description:
      "A full-stack Chrome extension that automatically detects accepted LeetCode submissions, extracts problem details and source code, stores solutions in a centralized database, and synchronizes them with GitHub for tracking and portfolio management.",
    github: "https://github.com/Sriram7755",
    problem:
      "Competitive programmers lose track of solved LeetCode solutions and struggle to consistently maintain a version-controlled repository of their progress.",
    solution:
      "Engineered an automated background script via Chrome Extension Manifest V3 that intercepts accepted submissions and syncs code directly to Spring Boot & GitHub.",
    architecture:
      "Manifest V3 content scripts & background workers → Java Spring Boot REST API → MongoDB storage & GitHub REST API commit automation.",
    outcome:
      "Eliminates manual copying of code, automating daily portfolio updates for developers actively practicing DSA.",
  },
  {
    id: "03",
    title: "INAIVALAM",
    subtitle: "Multi-Tenant AgriTech Mobile Ecosystem & Telemetry ML Platform",
    category: "Mobile + Cloud & ML",
    tech: ["Flutter", "Firebase", "Flask", "Python", "Scikit-learn", "REST APIs"],
    description:
      "Developed a multi-tenant AgriTech mobile ecosystem for marketplace commerce and logistics. Integrated real-time telemetry data streams and predictive machine learning models with a serverless Firebase backend to deliver actionable cultivation insights.",
    github: "https://github.com/Sriram7755",
    problem:
      "Farmers and agricultural suppliers lack integrated tools for direct marketplace commerce, real-time weather/soil telemetry analysis, and crop recommendations.",
    solution:
      "Created a unified multi-tenant app connecting farmers to buyers while delivering ML-driven crop health and harvest yield predictions.",
    architecture:
      "Flutter mobile frontend connected to Firebase Auth & Realtime Database, integrated with Python Flask microservices for ML inference.",
    outcome:
      "Award-winning AgriTech solution delivering real-time actionable insights to improve agricultural logistics and crop yields.",
  },
  {
    id: "04",
    title: "Legal AI Assistant",
    subtitle: "Context-Aware Multilingual Legal Assistance & RAG Platform",
    category: "AI / GenAI & RAG",
    tech: ["Python", "Flask", "DistilBERT", "LangGraph", "RAG", "ChromaDB"],
    description:
      "Developed an AI-driven legal assistance platform providing multilingual legal guidance, document generation, and step-by-step legal workflows for Indian citizens. Integrated LLMs, RAG, and vector databases for context-aware legal information.",
    github: "https://github.com/Sriram7755",
    problem:
      "Navigating complex Indian legal codes and procedures is overwhelming and costly for everyday citizens seeking legal clarity.",
    solution:
      "Built a retrieval-augmented generation (RAG) assistant leveraging vector search over legal statutes and fine-tuned NLP models to provide instant guidance.",
    architecture:
      "LangGraph workflow pipeline + ChromaDB vector embeddings + DistilBERT NLP classifier + Flask API backend delivering conversational answers.",
    outcome:
      "Enables high-accuracy legal information retrieval and automated legal draft generation in natural language.",
  },
];

export const codingProfiles = [
  {
    platform: "LeetCode",
    username: "Sriram_7755",
    solved: "330+",
    rating: "1531 Max Rating",
    rank: "Global Rank: 315,434",
    link: "https://leetcode.com/u/Sriram_7755/",
    accent: "#FFA116",
  },
  {
    platform: "GeeksforGeeks",
    username: "sriramsettu7755",
    solved: "300+",
    rating: "Overall Score: 950+",
    rank: "Institute Rank: 15 / 1200+",
    link: "https://www.geeksforgeeks.org/user/sriramsettu7755/",
    accent: "#2F9E44",
  },
  {
    platform: "SkillRack",
    username: "Sriram S",
    solved: "1300+",
    rating: "Gold Badges",
    rank: "Top Algorithmic Solver",
    link: "https://www.skillrack.com/",
    accent: "#3B82F6",
  },
];

export const achievementsData = [
  {
    year: "2026",
    title: "2nd Place — AGRI-HACKATHON",
    event: "Agri-Hackathon 2026",
    description: "Secured runner-up position for building an innovative ML-driven AgriTech solution for rural supply chains.",
  },
  {
    year: "2026",
    title: "Finalist — One Day Ideathon",
    event: "NIT Trichy — 2026",
    description: "Shortlisted among national top teams for presenting scalable software architecture solutions.",
  },
  {
    year: "2025",
    title: "Dr. Kalam Young Achiever Award",
    event: "Dr. Kalam Awards 2025",
    description: "Honored for outstanding technical excellence, project innovation, and academic contributions.",
  },
  {
    year: "2025",
    title: "1st Place — PRASHIDI National Level Project Expo",
    event: "PRASHIDI 2025",
    description: "Won 1st prize in the national level project exposition for full-stack system implementation.",
  },
  {
    year: "2025",
    title: "2nd Place — FRESHATHON",
    event: "Freshathon Hackathon 2025",
    description: "Secured 2nd place in a 24-hour rapid product development hackathon competition.",
  },
];

export const certificationsData = [
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    year: "2026",
    badge: "Official Certification",
  },
  {
    title: "Java with AI",
    issuer: "Udemy",
    year: "2026",
    badge: "Specialization",
  },
  {
    title: "Python Programming",
    issuer: "Infosys SpringBoard",
    year: "2025",
    badge: "Verified Course",
  },
  {
    title: "Generative AI and ChatGPT",
    issuer: "GeeksforGeeks",
    year: "2025",
    badge: "Specialization",
  },
  {
    title: "CSS Certificate",
    issuer: "Google Drive Verification",
    year: "Verified",
    link: "https://drive.google.com/file/d/1OjGZ8pdWP19VmhxexJ0GLxaqKLxhKTtl/view?usp=drive_link",
  },
  {
    title: "Frontend Development Certificate",
    issuer: "Google Drive Verification",
    year: "Verified",
    link: "https://drive.google.com/file/d/1OjV13bZaCj9b-b8zYqk7kZeQdmEUsGOi/view?usp=drive_link",
  },
  {
    title: "C Training Certificate",
    issuer: "Google Drive Verification",
    year: "Verified",
    link: "https://drive.google.com/file/d/1bUxCKiJQtMIPlcvmuzoMAogpW0cahj2b/view?usp=drive_link",
  },
  {
    title: "CPP Training Certificate",
    issuer: "Google Drive Verification",
    year: "Verified",
    link: "https://drive.google.com/file/d/1txt861lNZlwq2A_rD-nZG-iITd48Y-fP/view?usp=drive_link",
  },
  {
    title: "Basic Python Certificate",
    issuer: "Google Drive Verification",
    year: "Verified",
    link: "https://drive.google.com/file/d/1OWVDxi-18O1HoW_fE0UC5mB0PaHeL1Pn/view?usp=drive_link",
  },
];
