// src/data/portfolio.js
// كل بياناتك هنا — عدّلها في أي وقت، والموقع هيتحدّث تلقائياً
export const siteUrl = "https://louay-hamed.vercel.app/";
export const personal = {
  name: "Louay M.Muhannad Hamed",
  nameAr: "لؤي محمد مهند حامد",
  title: "Frontend Developer",
  subtitle: "React Developer",
  tagline:
    "I build fast, beautiful, and production-ready web interfaces with clean code and great UX.",
  location: "Damascus, Syria",
  email: "loay.hamed909@gmail.com",
  phone: "+963 938 643 537",
  resumeUrl: "/resume.pdf",
  availability: "Open to remote opportunities",
  bio: `Junior Frontend Developer with hands-on experience delivering production-level web applications — from design to deployment in just 10 days. I've built a full e-commerce platform (React, Tailwind, Strapi), architected large-scale Excel systems, and created operational dashboards for business and agricultural use. Continuously improving in advanced Excel, data analysis, and PMP-aligned project management.`,
  socials: {
    github: "https://github.com/Loayhamedd",
    linkedin: "https://linkedin.com/in/louay-hamed",
    email: "loay.hamed909@gmail.com",
    whatsapp: "963938643537",
    whatsappMessage:
      "Hi Louay, I saw your portfolio and I'd like to discuss a project with you.",
    instagram: "https://instagram.com/eng.louay_hamed",
    telegram: "https://t.me/LoayHamed0",
  },
};

// Helper لإنشاء رابط واتساب مع الرسالة الافتراضية
export const getWhatsAppUrl = () => {
  const { whatsapp, whatsappMessage } = personal.socials;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
};

export const stats = [
  { label: "Projects & Systems Built", value: "10+" },
  { label: "Production Deployments", value: "2" },
  { label: "Certifications Completed", value: "6" },
  { label: "Training Hours", value: "120+" },
];

export const skills = [
  {
    category: "Frontend",
    icon: "code",
    items: [
      { name: "React", level: 90 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
    ],
  },
  {
    category: "Backend & CMS",
    icon: "server",
    items: [
      { name: "Strapi CMS", level: 80 },
      { name: "REST APIs", level: 85 },
      { name: "MySQL", level: 70 },
      { name: "Firebase", level: 65 },
    ],
  },
  {
    category: "Tools & Others",
    icon: "wrench",
    items: [
      { name: "Git & GitHub", level: 88 },
      { name: "Figma", level: 82 },
      { name: "Postman", level: 80 },
      { name: "Advanced Excel", level: 85 },
      { name: "Nginx / Apache", level: 70 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "LILIES E-Commerce Platform",
    category: "Full E-Commerce · Production",
    categoryKey: "fullstack",
    description:
      "A full production-grade e-commerce web application for a cosmetics store, built from Figma design to production deployment in just 10 days.",
    highlights: [
      "React + Tailwind CSS frontend with custom box functionality",
      "Strapi CMS backend with authentication & product/category management",
      "Supports 100+ product categories",
      "Deployed on production server (shop.alldeltas.com) with 2 subdomains via Nginx/Apache",
      "Integrated 5+ REST API endpoints",
    ],
    tech: ["React", "Tailwind CSS", "Strapi", "REST API", "Nginx", "Figma"],
    image: "/images/lilies.jpg",
    liveUrl: "https://shop.alldeltas.com",
    githubUrl: null,
    featured: true,
  },
  {
    id: 2,
    title: "Furniture & Interior Store",
    category: "E-Commerce · Frontend",
    categoryKey: "frontend",
    description:
      "A mid-range online store for furniture and furnishings with a clean product catalog and integrated shopping cart, optimized for a smooth user experience.",
    highlights: [
      "Clean, organized product catalog",
      "Integrated shopping cart",
      "Optimized user experience & responsive design",
    ],
    tech: ["HTML5", "CSS3", "JavaScript (ES6)", "React"],
    image: "/images/furniture.jpg",
    liveUrl: null,
    githubUrl: "https://github.com/Loayhamedd/fashion-project",
    featured: true,
  },
  {
    id: 3,
    title: "Farm Management Excel Systems",
    category: "Data Systems",
    categoryKey: "data",
    description:
      "Two large-scale Excel systems for sheep and poultry farm management, each with 20+ structured worksheets, operational dashboards, and predictive analysis models for growth trends.",
    highlights: [
      "20+ structured worksheets per system",
      "Operational dashboards for tracking farm performance",
      "Predictive analysis models for growth trends",
      "Automated data workflows with Excel integration",
    ],
    tech: ["Advanced Excel", "Data Analysis", "Dashboards"],
    image: "/images/excel-system.jpg",
    liveUrl: null,
    githubUrl: null,
    featured: false,
  },
];

export const experience = [
  {
    id: 1,
    role: "Frontend Developer / Technical Assistant",
    roleShort: "Frontend Developer",
    company: "AllDeltas — Software & Consulting Division",
    companyShort: "AllDeltas",
    location: "Remote | United Arab Emirates",
    period: "Feb 2026 – Present",
    type: "Full-time",
    description:
      "Building production-level web applications and business systems for a UAE-based software & consulting division.",
    achievements: [
      "Engineered a full-scale e-commerce web application (LILIES) from design to deployment in just 10 days.",
      "Delivered complete solution: Figma UI → React/Tailwind frontend → Strapi CMS backend → production deployment.",
      "Deployed LILIES on production server (shop.alldeltas.com), configuring 2 subdomains + DNS via Nginx/Apache.",
      "Architected two large-scale Excel systems (20+ worksheets each) with dashboards and predictive analysis.",
      "Built 5+ operational dashboards and conducted structured data collection for agricultural studies.",
      "Prototyped an organizational system for 25+ employees using Organimi.",
    ],
    tech: ["React", "Tailwind CSS", "Strapi", "Nginx", "Excel", "Figma"],
  },
  {
    id: 2,
    role: "Front-End Development Trainee",
    roleShort: "Front-End Trainee",
    company: "Tamken X / Coder Initiative — تمكين المبرمج السوري",
    companyShort: "Tamken X",
    location: "Damascus, Syria",
    period: "Jan 2025 – Mar 2025",
    type: "Training · 120 hours",
    description:
      "Intensive front-end training covering HTML5, CSS3, responsive design, JavaScript, and React fundamentals.",
    achievements: [
      "Completed 120 training hours in front-end development.",
      "Built responsive interfaces from Figma designs.",
      "Worked with REST APIs and dynamic data handling.",
      "Collaborated in a team environment on real projects.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor's Degree in Information Technology Engineering",
    degreeShort: "Information Technology Engineering",
    school: "Syrian International University for Science and Technology (IUST)",
    schoolShort: "IUST",
    location: "Ghabagheb, Daraa Highway, Syria",
    period: "2019 – 2025",
    description:
      "Comprehensive IT engineering program covering software development, databases, networking, and systems analysis.",
  },
];

export const certifications = [
  {
    id: 1,
    title: "Professional Project Management (PMP) Course – PMBOK 8th Edition",
    issuer: "Insight Training & Consulting",
    year: "2026",
    status: "Completed",
  },
  {
    id: 2,
    title: "English Language – Level 2B",
    issuer: "ALTC",
    year: "2026",
    status: "Completed",
  },
  {
    id: 3,
    title: "Advanced Excel Skills",
    issuer: "Edraak Platform",
    year: "2026",
    status: "In Progress",
  },
  {
    id: 4,
    title: "Oracle Database 11g: SQL Fundamentals",
    issuer: "New Horizons Training Center",
    year: "2024",
    status: "Completed",
  },
  {
    id: 5,
    title: "Oracle Database 11g: Develop PL/SQL Program Units",
    issuer: "New Horizons Training Center",
    year: "2024",
    status: "Completed",
  },
  {
    id: 6,
    title: "Oracle Database 11g: Administration Workshop I",
    issuer: "New Horizons Training Center",
    year: "2024",
    status: "Completed",
  },
  {
    id: 7,
    title: "Accounting Fundamentals for Non-Specialists",
    issuer: "Asia Center for Vocational Training",
    year: "2024",
    status: "Completed",
  },
];

export const languages = [
  { name: "Arabic", level: "Native", percent: 100 },
  { name: "English", level: "B2 (Upper-Intermediate)", percent: 75 },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];
