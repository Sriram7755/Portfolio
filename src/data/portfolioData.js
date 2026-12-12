// Portfolio Data Store for Sriram S

export const personalDetails = {
  name: "SRIRAM S",
  primaryRoles: ["Software Engineer", "AI/ML Engineer", "AWS / Cloud Practitioner"],
  headline: "Building software systems that turn complex problems into useful products.",
  subheadline:
    "B.E. CSE (AI&ML) student focused on Java backend, full-stack engineering, machine learning, and AWS.",
  education: {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.E. Computer Science & Engineering (AI & ML)",
    cgpa: "8.31",
    cgpaNote: "8.31/10 (4th Semester)",
    period: "2024–2028",
    status: "Undergraduate Student",
    higherSecondary: {
      institution: "Adharsh Vidhyalaya Matric Higher Secondary School",
      qualification: "Higher Secondary",
      percentage: "86.3%",
      period: "2023–2024",
    },
  },
  resumeLink: "https://drive.google.com/drive/folders/1XJbHzJlP9rC2C3cH0yQykbCMNrMiKYdN",
  socials: {
    linkedin: "https://www.linkedin.com/in/sriram-s-a7382a329/",
    github: "https://github.com/Sriram7755",
    leetcode: "https://leetcode.com/u/Sriram_7755/",
    gfg: "https://www.geeksforgeeks.org/user/sriramsettu7755/",
  },
  contact: {
    email: "sriram.s2024aiml@sece.ac.in",
    secondaryEmail: "sriramsettu7755@gmail.com",
    phone: "+91 6383422492",
    location: "Sri Eshwar College Of Engineering, Coimbatore",
    web3formsKey: "c9b11431-7233-46f9-ae5b-126662d6c4f4",
  },
};

export const quickStats = [
  { label: "LeetCode Solved", value: "400+", subtext: "1,826 Max Rating" },
  { label: "GFG Solved", value: "400+", subtext: "Institute Rank 10 / 1200+" },
  { label: "SkillRack Solved", value: "1300+", subtext: "Algorithmic Challenges" },
  { label: "Internships", value: "2", subtext: "Full Stack & MLOps" },
  { label: "Core Projects", value: "4", subtext: "Production Architectures" },
];

export const skillCategories = [
  {
    category: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "C", "C++", "HTML5", "CSS3"],
  },
  {
    category: "Frontend Development",
    skills: ["React.js", "Framer Motion", "Responsive Design", "Modern UI/UX"],
  },
  {
    category: "Backend Development",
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
    category: "AI & Machine Learning",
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
    category: "Databases",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "ChromaDB", "Firebase"],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "AWS (EC2, ECS, ECR, IAM, Route 53, ELB, Auto Scaling)",
      "Docker",
      "GitHub Actions",
      "MLflow",
      "Render",
    ],
  },
  {
    category: "Core Concepts",
    skills: [
      "OOP",
      "Data Structures & Algorithms (DSA)",
      "DBMS",
      "Operating Systems",
      "REST APIs",
      "Microservices",
      "JWT Authentication",
    ],
  },
  {
    category: "Development Tools",
    skills: ["Git", "GitHub", "Postman", "Google Colab", "Vercel", "Render", "VS Code", "IntelliJ IDEA"],
  },
];

export const experienceData = [
  {
    role: "Full Stack Development Intern",
    company: "Better Tomorrow",
    type: "Internship",
    year: "2026",
    skills: ["React.js", "JavaScript", "REST APIs", "MongoDB"],
    points: [
      "Built modular React.js interfaces and integrated secure REST APIs backed by MongoDB.",
      "Collaborated on full-stack architecture optimizations and bug resolution for live web apps.",
    ],
  },
  {
    role: "MLOps Intern",
    company: "Aptitude Guru HEM",
    type: "Internship",
    year: "2026",
    skills: ["Python", "Docker", "MLflow", "FastAPI", "GitHub Actions", "AWS"],
    points: [
      "Built automated ML deployment pipelines using FastAPI, Docker, and GitHub Actions.",
      "Tracked model experiments with MLflow and explored scalable deployment on AWS.",
    ],
  },
];

export const projectsData = [
  {
    id: "01",
    title: "MediQR",
    subtitle: "Containerized Pharmacy Platform with Predictive ML",
    category: "Full Stack + ML & MLOps",
    tech: ["FastAPI", "React.js", "MySQL", "Scikit-learn", "Docker"],
    description:
      "Containerized pharmacy platform combining predictive demand forecasting, expiry-risk ML pipelines, and QR-based patient record retrieval.",
    features: [
      "Demand forecasting & expiry-risk ML pipelines",
      "Instant QR-based medical record lookup",
      "Role-based inventory workflows in Docker",
    ],
    github: "https://github.com/Sriram7755",
    problem:
      "Pharmacies face inventory loss from expired stock, unpredictable demand, and slow record lookup.",
    solution:
      "Built predictive demand and expiry-risk models alongside instant QR-code medical record retrieval.",
    architecture:
      "FastAPI REST backend connected to MySQL & Scikit-learn inference, Dockerized for a React frontend.",
    architectureFlow: ["React.js Client", "FastAPI REST API", "Scikit-learn ML + MySQL", "Docker Container"],
    outcome:
      "Reduced inventory waste prediction error and streamlined patient checkouts via QR scanning.",
  },
  {
    id: "02",
    title: "Recall_IQ",
    year: "2026",
    subtitle: "LeetCode Solution Tracker & GitHub Sync Extension",
    category: "Chrome Extension + Full Stack",
    tech: ["JavaScript", "Manifest V3", "Spring Boot", "MongoDB", "GitHub"],
    description:
      "Full-stack Chrome extension that detects accepted LeetCode submissions, stores solutions in MongoDB, and syncs them automatically to GitHub.",
    features: [
      "Auto-detects accepted LeetCode submissions (Manifest V3)",
      "Centralized code & problem metadata in MongoDB",
      "Automated GitHub commits via Spring Boot API",
    ],
    github: "https://github.com/Sriram7755",
    problem:
      "Developers struggle to track solved LeetCode problems and keep a version-controlled GitHub log.",
    solution:
      "Manifest V3 background scripts intercept accepted submissions and push them via Spring Boot to MongoDB and GitHub.",
    architecture:
      "Manifest V3 extension → Java Spring Boot REST API → MongoDB & GitHub REST API commit sync.",
    architectureFlow: ["Manifest V3 Extension", "Spring Boot REST API", "MongoDB Storage", "GitHub Sync API"],
    outcome:
      "Eliminates manual code copying and automates daily DSA portfolio updates.",
  },
  {
    id: "03",
    title: "INAIVALAM",
    year: "2025",
    subtitle: "Multi-Tenant AgriTech Ecosystem & Telemetry ML",
    category: "Mobile + Cloud & ML",
    tech: ["Flutter", "Firebase", "Flask", "Python", "Scikit-learn", "REST APIs"],
    description:
      "Multi-tenant AgriTech mobile app for marketplace commerce and logistics, combining real-time telemetry with ML-driven crop insights.",
    features: [
      "Multi-tenant marketplace commerce & logistics",
      "Real-time telemetry with serverless Firebase backend",
      "Crop health & yield predictions via Flask ML API",
    ],
    github: "https://github.com/Sriram7755",
    problem:
      "Farmers lack unified tools for direct marketplace commerce, live telemetry, and crop yield insights.",
    solution:
      "Built a multi-tenant mobile ecosystem pairing Firebase realtime data with Flask ML inference.",
    architecture:
      "Flutter mobile app connected to Firebase Auth/RTDB and Python Flask ML microservices.",
    architectureFlow: ["Flutter Mobile App", "Firebase Auth & RTDB", "Flask Microservices", "Scikit-learn Inference"],
    outcome:
      "Award-winning AgriTech solution delivering actionable insights for crop yields and logistics.",
  },
  {
    id: "04",
    title: "Lexora — Legal AI Assistant",
    year: "2025",
    subtitle: "Multilingual Legal Assistance & RAG Platform",
    category: "AI / GenAI & RAG",
    tech: ["Python", "Flask", "DistilBERT", "LangGraph", "RAG", "ChromaDB"],
    description:
      "AI legal assistance platform offering multilingual legal guidance, document generation, and guided legal workflows powered by RAG and vector search.",
    features: [
      "Multilingual legal guidance & citizen workflows",
      "Context-aware RAG with ChromaDB & LangGraph",
      "DistilBERT classification & automated draft generation",
    ],
    github: "https://github.com/Sriram7755",
    problem:
      "Navigating complex Indian legal statutes and procedures is slow and costly for citizens.",
    solution:
      "Engineered a RAG pipeline over legal statutes combining ChromaDB retrieval, LangGraph, and DistilBERT.",
    architecture:
      "LangGraph workflow + ChromaDB embeddings + DistilBERT classifier served via Flask API.",
    architectureFlow: ["Multilingual Query", "LangGraph Workflow", "ChromaDB + DistilBERT", "Flask API Output"],
    outcome:
      "Delivers accurate legal retrieval and automated draft generation in natural language.",
  },
];

export const codingProfiles = [
  {
    platform: "LeetCode",
    username: "Sriram_7755",
    solved: "400+",
    rating: "1,826 Max Rating",
    rank: "Global Rank: 64,736",
    link: "https://leetcode.com/u/Sriram_7755/",
    accent: "#FFA116",
  },
  {
    platform: "GeeksforGeeks",
    username: "sriramsettu7755",
    solved: "400+",
    rating: "Overall Score: 950+",
    rank: "Institute Rank: 10 / 1200+",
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
    event: "Industry Hackathon • 2026",
    description: "Runner-up for building an ML-driven AgriTech solution for rural supply chains.",
  },
  {
    year: "2026",
    title: "Finalist — One Day Ideathon",
    event: "NIT Trichy • 2026",
    description: "Shortlisted among national finalists for scalable software architecture design.",
  },
  {
    year: "2025",
    title: "Dr. Kalam Young Achiever Award",
    event: "Dr. Kalam Awards • 2025",
    description: "Honored for technical excellence, project innovation, and academic contributions.",
  },
  {
    year: "2025",
    title: "1st Place — PRASHIDI National-Level Project Expo",
    event: "PRASHIDI • 2025",
    description: "1st prize in the national-level expo for full-stack system implementation.",
  },
  {
    year: "2025",
    title: "2nd Place — FRESHATHON",
    event: "Intra-College Hackathon • 2025",
    description: "2nd place in a 24-hour rapid product development hackathon.",
  },
];

export const certificationsData = [
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    year: "2026",
    badge: "Official Certification",
    link: "https://drive.google.com/file/d/1jAWYyFN182RqqBjsj23O1mHKfcKlycGz/view?usp=drive_link",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2026",
    badge: "Official Certification",
    link: "https://drive.google.com/file/d/1cHBzKEjAtCNDhxKXJeoq4AGMfdImS5Ri/view?usp=drive_link",
  },
  {
    title: "AWS AI Practitioner",
    issuer: "Amazon Web Services",
    year: "2026",
    badge: "Official Certification",
    link: "https://drive.google.com/file/d/1GYaxNnGPoopNaNP3LOBGjmD3_pfpDhlW/view?usp=drive_link",
  },
  {
    title: "Certified Software Engineer",
    issuer: "HackerRank",
    year: "2026",
    badge: "Official Certification",
    link: "https://drive.google.com/file/d/1JFjLKPEY1T9NVTXteG7PIXxA_2o6tHRc/view?usp=drive_link",
  },
  {
    title: "Certified Java with AI",
    issuer: "Udemy",
    year: "2026",
    badge: "Specialization",
    link: "https://drive.google.com/file/d/1YlAow0ie4lfziKFT_SYDN087lNSQMnmR/view?usp=drive_link",
  },
  {
    title: "Certified Python Programming",
    issuer: "Infosys SpringBoard",
    year: "2025",
    badge: "Verified Course",
  },
  {
    title: "Certified Generative AI and ChatGPT",
    issuer: "GeeksforGeeks",
    year: "2025",
    badge: "Specialization",
    link: "https://drive.google.com/file/d/1_Ey2MXR-UTaX3Yp0PqDYB_6m4XHsaEKW/view?usp=drive_link",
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
