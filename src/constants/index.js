import {
  mobile, backend, creator, web,
  javascript, html, css, reactjs, tailwind,
  nodejs, mongodb, git, figma, threejs,
} from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Full Stack Developer", icon: web },
  { title: "AI/ML Engineer", icon: mobile },
  { title: "Web3 & Blockchain", icon: backend },
  { title: "Data Structures & Algorithms", icon: creator },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs },
  { name: "git", icon: git },
  { name: "figma", icon: figma },
];

const experiences = [
  {
    title: "AI/ML Intern",
    company_name: "SSPL-DRDO",
    icon: web,
    iconBg: "#E6DEDD",
    date: "Jun 2026 – Present",
    points: [
      "Built and optimized end-to-end ML pipelines for research datasets, including data preprocessing, feature engineering, and model training, improving processing efficiency by 15–20%.",
      "Built and tuned supervised ML models using cross-validation and hyperparameter tuning, improving generalization by 10–15% and reducing overfitting by 20–25%.",
    ],
  },
  {
    title: "Web3 & Blockchain Fellow",
    company_name: "Dora DAO",
    icon: mobile,
    iconBg: "#090e12",
    date: "Jul 2025 – Sep 2025",
    points: [
      "Completed structured fellowship on blockchain fundamentals, decentralized systems, and smart contract architecture.",
      "Collaborated with a global cohort of 100+ participants on Web3 discussions, protocol design, and decentralized application concepts.",
    ],
  },
];

const projects = [
  {
    name: "DisasterNet",
    description: "AI-powered disaster response system using TF-IDF feature extraction and Random Forest classifier for real-time alert severity prediction with Google Maps API integration.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "tensorflow.js", color: "green-text-gradient" },
      { name: "firebase", color: "pink-text-gradient" },
    ],
    image: web,
    source_code_link: "https://github.com/simransethi06/disaster-net",
  },
  {
    name: "VitalPath",
    description: "Progressive healthcare web app leveraging MediaPipe pose estimation for real-time exercise tracking and posture correction with 20+ secured RESTful APIs.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "node.js", color: "green-text-gradient" },
      { name: "mediapipe", color: "pink-text-gradient" },
    ],
    image: mobile,
    source_code_link: "https://github.com/simransethi06/VitalPath",
  },
  {
    name: "CollabForge",
    description: "Real-time collaborative code editor using Socket.io and WebSockets with Gemini AI assistant and Monaco Editor supporting 12+ programming languages.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "socket.io", color: "green-text-gradient" },
      { name: "gemini-ai", color: "pink-text-gradient" },
    ],
    image: backend,
    source_code_link: "https://github.com/simransethi06/CollabForge",
  },
];

export { services, technologies, experiences, projects };