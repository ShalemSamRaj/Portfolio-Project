import { PersonalInfo, Project, Experience, Skill, Education } from "../types";
import { Github, Linkedin, Twitter, Mail, ExternalLink } from "lucide-react";

import ProfileImage from "../assets/images/profile.png"; // Replace with marketer image if you have
import ResumePDF from "../assets/pdfs/myResume.pdf";

// Project Images
import ProjectOne from "../assets/images/projects/1.png";
import ProjectTwo from "../assets/images/projects/2.png";
import ProjectThree from "../assets/images/projects/3.png";
// import ProjectFour from "../assets/images/projects/4.png";
// import ProjectFive from "../assets/images/projects/5.png";
// import ProjectSix from "../assets/images/projects/6.png";

// Service Images
import ServiceOne from "../assets/images/services/1.jpg";
import ServiceTwo from "../assets/images/services/2.png";
import ServiceThree from "../assets/images/services/3.png";
import ServiceFour from "../assets/images/services/4.png";
import ServiceFive from "../assets/images/services/5.png";
import ServiceSix from "../assets/images/services/6.png";
import ServiceSeven from "../assets/images/services/7.png";

type Sections = {
  contact?: number;
  education?: number;
  experience?: number;
  hero?: number;
  projects?: number;
  services?: number;
  skills?: number;
};
export const showSection: Sections = {
  contact: 1,
  education: 1,
  experience: 1,
  hero: 1,
  projects: 1,
  // services: 1,
  skills: 1,
};

const navIts: { label: string; href: string }[] = [];

if (showSection.hero) {
  navIts.push({ label: "Home", href: "#home" });
}
if (showSection.projects) {
  navIts.push({ label: "Projects", href: "#projects" });
}
if (showSection.experience) {
  navIts.push({ label: "Experience", href: "#experience" });
}
if (showSection.services) {
  navIts.push({ label: "Services", href: "#services" });
}
if (showSection.skills) {
  navIts.push({ label: "Skills", href: "#skills" });
}
if (showSection.education) {
  navIts.push({ label: "Education", href: "#education" });
}
if (showSection.contact) {
  navIts.push({ label: "Contact", href: "#contact" });
}

export const navItems = navIts;

export const personalInfo: PersonalInfo = {
  name: "Shalem Sam Raj Tara",
  role: "Senior Systems Engineer | Full Stack Developer",
  bio: `Experienced Full Stack Web Developer proficient in both frontend and backend in javascript. Skilled in building scalable, responsive applications with strong user experience. Passionate about learning new technologies and delivering high-quality solutions.`,
  location: "Vizianagaram, India",
  email: "tshalemsamraj@gmail.com",
  avatar: ProfileImage,
  resume: ResumePDF,
  socialLinks: [
    {
      id: "linkedin",
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/shalem-sam-raj-t-a0b554251/",
      icon: "Linkedin",
    },
  ],
};

export const categories = [
  { id: "all", label: "All" },
  { id: "react", label: "React" },
  { id: "angular", label: "Angular" },
  // { id: "express", label: "Express" },
  { id: "node", label: "Node" },
  // { id: "mongodb", label: "MongoDB" },
  // { id: "postgresql", label: "PostgreSQL" },
  // { id: "typescript", label: "Typescript" },
];

export const projects: Project[] = [
  {
    id: "project1",
    title: "Omega Application",
    description:
      "Task management system with role-based access for supervisors and technicians.",
    detailedDescription:
      "Developed a scalable task management application enabling supervisors to assign and track tasks while technicians update progress. Implemented responsive UI and integrated backend services.",

    technologies: ["react", "typescript"],

    imageUrl: ProjectOne,
    featured: true,
    category: "react",

    stats: [
      { label: "Application Type", value: "Enterprise" },
      { label: "Users", value: "Internal Teams" },
      { label: "Code Quality", value: "High" },
      { label: "Testing", value: "Unit Tested" },
    ],

    results: [
      "Enabled efficient task tracking and assignment workflow",
      "Improved collaboration between supervisors and technicians",
      "Delivered scalable and maintainable React architecture",
      "Ensured high code quality using SonarQube and testing tools",
    ],
  },

  {
    id: "project2",
    title: "Pulse Application",
    description:
      "Project and portfolio management system for global initiative tracking.",
    detailedDescription:
      "Built and enhanced UI for a global project tracking system. Worked on debugging, performance optimization, and backend integration for improved usability.",

    technologies: ["react", "node", "express", "postgresql"],

    imageUrl: ProjectTwo,
    featured: true,
    category: "node",

    stats: [
      { label: "Scope", value: "Global Projects" },
      { label: "Architecture", value: "Full Stack" },
      { label: "Performance", value: "Optimized" },
      { label: "Support", value: "Production Support" },
    ],

    results: [
      "Improved application performance and responsiveness",
      "Resolved production issues through debugging and client interaction",
      "Enhanced user experience for project tracking workflows",
      "Maintained stable and scalable full-stack system",
    ],
  },

  {
    id: "project3",
    title: "Quant Excellence",
    description: "Platform showcasing AI tools and their capabilities.",
    detailedDescription:
      "Developed responsive UI using Angular and created intuitive navigation for users to explore AI services effectively.",

    technologies: ["typescript"],

    imageUrl: ProjectThree,
    featured: false,
    category: "angular",

    stats: [
      { label: "Platform Type", value: "AI Showcase" },
      { label: "UI", value: "Responsive" },
      { label: "Framework", value: "Angular" },
      { label: "UX", value: "Improved Navigation" },
    ],

    results: [
      "Built responsive and user-friendly interface",
      "Improved accessibility of AI tools through better navigation",
      "Enhanced overall user experience across devices",
      "Clearly presented AI services and their functionalities",
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "exp1",
    role: "Senior Systems Engineer",
    company: "Infosys Ltd",
    duration: "Jan 2022 - Present",
    description:
      "Working as a Full Stack Developer contributing to multiple enterprise applications. Involved in end-to-end SDLC including development, testing, deployment, and support.",
    technologies: [
      "React.js",
      "Angular",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redux",
    ],
    companyUrl: "https://www.infosys.com",
  },
];

export const services = [
  {
    id: "service1",
    name: "SEO Optimization",
    description:
      "Boost organic rankings with technical SEO, keyword strategy, audits, and content planning.",
    imgUrl: ServiceOne,
    altText: "seo-service",
    hireUrl: "https://www.fiverr.com",
  },
  {
    id: "service2",
    name: "Social Media Marketing",
    description:
      "Grow your brand on Instagram, TikTok, YouTube, and Facebook using proven engagement strategies.",
    imgUrl: ServiceTwo,
    altText: "smm-service",
    hireUrl: "https://www.fiverr.com",
  },
  {
    id: "service3",
    name: "Google & Meta Ads",
    description:
      "Run high-converting ad campaigns with optimized targeting, keyword selection, and landing pages.",
    imgUrl: ServiceThree,
    altText: "ads-service",
    hireUrl: "https://www.fiverr.com",
  },
  {
    id: "service4",
    name: "Brand Identity Development",
    description:
      "Build modern brand guidelines including typography, palette, voice, and complete identity.",
    imgUrl: ServiceFour,
    altText: "brand-service",
    hireUrl: "https://www.fiverr.com",
  },
  {
    id: "service5",
    name: "Content Strategy",
    description:
      "Plan and execute high-performing content strategies for blogs, YouTube, and social media.",
    imgUrl: ServiceFive,
    altText: "content-service",
    hireUrl: "https://www.fiverr.com",
  },
  {
    id: "service6",
    name: "Marketing Automation",
    description:
      "Automate posts, emails, funnels, and workflows using tools like Zapier, HubSpot, and Mailchimp.",
    imgUrl: ServiceSix,
    altText: "automation-service",
    hireUrl: "https://www.fiverr.com",
  },
  {
    id: "service7",
    name: "Website Conversion Optimization",
    description:
      "Improve your website’s conversion rate using heatmaps, analytics, UX enhancements, and A/B testing.",
    imgUrl: ServiceSeven,
    altText: "cro-service",
    hireUrl: "https://www.fiverr.com",
  },
];

export function getCategoryIcon(category: string) {
  switch (category) {
    case "frontend":
      return "🎨";
    case "backend":
      return "⚙️";
    case "design":
      return "🖌️";
    case "other":
      return "🔧";
    default:
      return "💻";
  }
}

export const skillsTitles = {
  frontend: "Frontend",
  backend: "Backend",
  design: "UI & Styling",
  other: "Tools & Others",
};

export const skills: Skill[] = [
  { id: "skill1", name: "React.js", category: "frontend", level: 5 },
  { id: "skill2", name: "Angular", category: "frontend", level: 4 },
  { id: "skill3", name: "JavaScript", category: "frontend", level: 5 },
  { id: "skill4", name: "TypeScript", category: "frontend", level: 4 },

  { id: "skill5", name: "Node.js", category: "backend", level: 4 },
  { id: "skill6", name: "Express.js", category: "backend", level: 4 },
  { id: "skill7", name: "PostgreSQL", category: "backend", level: 4 },

  { id: "skill8", name: "HTML", category: "design", level: 5 },
  { id: "skill9", name: "CSS", category: "design", level: 5 },
  { id: "skill10", name: "Bootstrap", category: "design", level: 4 },
  { id: "skill11", name: "Material UI", category: "design", level: 4 },
  { id: "skill12", name: "Tailwind CSS", category: "design", level: 4 },

  { id: "skill13", name: "Redux", category: "other", level: 4 },
  { id: "skill14", name: "Git", category: "other", level: 4 },
  { id: "skill15", name: "Jest", category: "other", level: 3 },
  { id: "skill16", name: "Postman", category: "other", level: 4 },
];

export const education: Education[] = [
  {
    id: "edu1",
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Anil Neerukonda Institute of Technology and Sciences",
    duration: "",
    description: "Affiliated to Andhra University | CGPA: 78%",
  },
  {
    id: "edu2",
    degree: "Intermediate",
    institution: "Narayana Junior College",
    duration: "",
    description: "Board of Intermediate Education | 94%",
  },
  {
    id: "edu3",
    degree: "SSC",
    institution: "Chanakya Public School",
    duration: "",
    description: "CGPA: 9.7",
  },
];

// https://docs.google.com/forms/d/e/1FAIpQLSf84lKny237YUAN7jNkVZ7e64FSG9cvAFZ0HNBsgaNMHkaLxA/viewform?usp=pp_url&entry.3382463=Sam+Raj&entry.646173260=sample@test.com&entry.954077515=test

// Keeping your structure
export const googleFormIds = {
  name: import.meta.env.VITE_FORM_NAME,
  email: import.meta.env.VITE_FORM_EMAIL,
  message: import.meta.env.VITE_FORM_MESSAGE,
  formId: import.meta.env.VITE_FORM_ID,
};

export const getSocialIcon = (iconName: string) => {
  switch (iconName) {
    case "Github":
      return Github;
    case "Linkedin":
      return Linkedin;
    case "Twitter":
      return Twitter;
    case "Mail":
      return Mail;
    case "ExternalLink":
      return ExternalLink;
    default:
      return ExternalLink;
  }
};
