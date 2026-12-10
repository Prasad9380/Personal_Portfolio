// All content below is sourced directly from Prasad's resume.
// Do not add companies, projects, links, or numbers that are not present there.

export const profile = {
  name: "Prasad Manjunath Kandagal",
  shortName: "Prasad M. Kandagal",
  initials: "PMK",
  role: "Java Full Stack Developer | Spring Boot | React.js | DevOps",
  location: "Bangalore, India",
  phone: "+91 9380757218",
  email: "prasadmk2004@gmail.com",
  linkedin: "linkedin.com/in/prasadmk",
  linkedinUrl: "https://linkedin.com/in/prasadmk",
  github: "github.com/Prasad9380",
  githubUrl: "https://github.com/Prasad9380",
  summary:
    "Entry-level Java Full Stack Developer with internship experience building web applications using Java, Spring Boot, React.js, and MySQL. Strong foundation in Object-Oriented Programming (OOP), RESTful APIs, MVC architecture, Spring Security, Spring Data JPA, and Hibernate. Skilled in developing backend services, integrating frontend applications, implementing JWT authentication, and designing relational databases. Familiar with Docker, Linux, GitHub Actions, GitLab CI, AWS fundamentals, and Agile methodologies.",
  resumeFile: `${import.meta.env.BASE_URL}resume/Prasad_Kandagal_Java_Full_Stack_Fresher.pdf`,
};

export const heroPipeline = [
  { id: "react", label: "React", x: 50, y: 12 },
  { id: "spring", label: "Spring Boot", x: 14, y: 34 },
  { id: "security", label: "Security", x: 84, y: 34 },
  { id: "jpa", label: "JPA", x: 10, y: 68 },
  { id: "mysql", label: "MySQL", x: 50, y: 82 },
  { id: "docker", label: "Docker", x: 90, y: 68 },
  { id: "java", label: "Java", x: 50, y: 50 },
] as const;

export const heroConnections: [string, string][] = [
  ["react", "spring"],
  ["react", "security"],
  ["react", "java"],
  ["spring", "jpa"],
  ["security", "docker"],
  ["jpa", "mysql"],
  ["docker", "mysql"],
  ["java", "mysql"],
];

export type SkillCategory = {
  id: string;
  label: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    skills: ["Java", "JavaScript (ES6)", "SQL", "Python (Basic)"],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      "Spring Boot 3",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "JDBC",
      "RESTful APIs",
      "Lombok",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: ["React.js", "React Hooks", "React Router", "HTML5", "CSS3", "Bootstrap", "Axios"],
  },
  {
    id: "database",
    label: "Database",
    skills: ["MySQL", "Database Design", "Normalization"],
  },
  {
    id: "devops",
    label: "DevOps & Cloud",
    skills: ["Docker", "Linux", "GitHub Actions", "GitLab CI", "AWS Fundamentals"],
  },
  {
    id: "tools",
    label: "Developer Tools",
    skills: ["Git", "GitHub", "Postman", "IntelliJ IDEA", "Eclipse", "VS Code"],
  },
  {
    id: "core",
    label: "Core Concepts",
    skills: [
      "OOP",
      "Collections",
      "Exception Handling",
      "Multithreading",
      "JVM",
      "Data Structures & Algorithms",
      "Agile Scrum",
    ],
  },
];

export const experience = [
  {
    role: "Java Full Stack Developer Intern",
    company: "Pentagon Space Pvt Ltd",
    period: "July 2026 – Present",
    location: "Bangalore",
    highlights: [
      "Develop and enhance full-stack application features using Java, Spring Boot, React.js, and MySQL in a collaborative environment.",
      "Engineer RESTful APIs and implement backend business logic following Controller-Service-Repository architecture.",
      "Design and manage database operations using MySQL, Spring Data JPA, Hibernate, and SQL queries.",
      "Create reusable React components and responsive user interfaces using React Hooks, HTML5, CSS3, and Bootstrap.",
      "Strengthen application reliability through exception handling, input validation, debugging, and API testing.",
      "Collaborate using Git and GitHub while leveraging Docker, Linux, and CI/CD workflows with GitHub Actions and GitLab CI.",
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  tag: string;
  tech: string[];
  description: string;
  features: string[];
  repoUrl?: string;
  visual: "healthcare" | "shop";
};

export const projects: Project[] = [
  {
    id: "healthcare-management",
    name: "Healthcare Management System",
    tag: "01",
    tech: ["Java", "Spring Boot 3", "Spring Security", "MySQL", "Hibernate"],
    description:
      "Role-based healthcare platform with separate Admin, Doctor, and Patient portals for managing appointments end to end.",
    features: [
      "Admin, Doctor, and Patient portals with role-based access control using Spring Security and SecurityFilterChain",
      "Appointment scheduling module with availability validation and duplicate booking prevention",
      "Appointment lifecycle management (REQUESTED, ACCEPTED, REJECTED) with automated email notifications via JavaMailSender",
      "Structured relational database entities and custom Spring Data JPA queries",
      "Dashboards for appointment tracking and management",
    ],
    visual: "healthcare",
  },
  {
    id: "shopease",
    name: "ShopEase: Full-Stack E-Commerce Platform",
    tag: "02",
    tech: ["Java 17", "Spring Boot 3", "Spring Security", "MySQL", "React 18"],
    description:
      "Full-stack e-commerce platform built with Spring Boot REST APIs, JPA, Flyway, MySQL, and React, featuring product catalog, cart, wishlist, coupons, checkout, and order tracking.",
    features: [
      "JWT authentication, role-based access control, email verification, and password reset",
      "Secure payment processing with Razorpay, including webhooks and signature verification",
      "Transaction-safe order management with inventory locking to prevent overselling",
      "Deployed using Docker Compose and Nginx",
      "Automated testing using JUnit, Vitest, and Playwright",
    ],
    visual: "shop",
  },
];

export const certifications = [
  {
    name: "Java Full Stack Development",
    topics: "Pentagon Space Pvt Ltd",
  },
  {
    name: "Java Fundamentals",
    topics: "Scalar Topics",
  },
  {
    name: "AWS Cloud Practitioner Essentials",
    topics: "AWS Skill Builder",
  },
  {
    name: "SQL and Database Fundamentals",
    topics: "Relational databases and SQL",
  },
];

export const education = {
  degree: "Bachelor of Engineering — Computer Science & Engineering",
  institution: "Adichunchanagiri University, BG Nagar",
  period: "2022 – 2026",
  cgpa: "7.9 / 10",
  coursework: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Software Engineering"],
};

export const pipelineStages = [
  { id: "code", label: "Code", detail: "Spring Boot REST APIs and React frontends, written with OOP principles." },
  { id: "git", label: "Git", detail: "Version control — branches, commits, and pull requests." },
  { id: "github", label: "GitHub", detail: "Central repository for review and collaboration." },
  { id: "cicd", label: "CI/CD", detail: "Automated build and test workflows in GitHub Actions & GitLab CI." },
  { id: "docker", label: "Docker", detail: "Containerizing the app for consistent environments." },
  { id: "aws", label: "AWS", detail: "Cloud fundamentals through AWS Cloud Practitioner Essentials." },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
