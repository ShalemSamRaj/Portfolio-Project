import { PersonalInfo, Project, Experience, Skill, Education } from "../types";
import { Github, Linkedin, Twitter, Mail, ExternalLink } from "lucide-react";

import ProfileImage from "../assets/images/profile.png"; // Replace with marketer image if you have
import ResumePDF from "../assets/pdfs/myResume.pdf";

// Project Images
import ProjectOne from "../assets/images/projects/1.png";
import ProjectTwo from "../assets/images/projects/2.png";
import ProjectThree from "../assets/images/projects/3.png";
import ProjectFour from "../assets/images/projects/4.png";
import ProjectFive from "../assets/images/projects/5.png";
import ProjectSix from "../assets/images/projects/6.png";

// Service Images
import ServiceOne from "../assets/images/services/1.jpg";
import ServiceTwo from "../assets/images/services/2.png";
import ServiceThree from "../assets/images/services/3.png";
import ServiceFour from "../assets/images/services/4.png";
import ServiceFive from "../assets/images/services/5.png";
import ServiceSix from "../assets/images/services/6.png";
import ServiceSeven from "../assets/images/services/7.png";

export const showSection = {
  contact: 1,
  education: 1,
  experience: 1,
  hero: 1,
  projects: 1,
  services: 1,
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
  name: "Adam Morris",
  role: "Freelance Digital Marketer",
  bio: "Digital marketer with 6+ years of proven experience in scaling brands using SEO, social media marketing, paid ads, and conversion-focused funnels. I help businesses increase revenue through data-driven strategies.",
  location: "New York, USA",
  email: "contact@avamorris.com",
  avatar: ProfileImage,
  resume: ResumePDF,
  socialLinks: [
    {
      id: "linkedin",
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/avamorris",
      icon: "Linkedin",
    },
    {
      id: "twitter",
      name: "Twitter",
      url: "https://twitter.com/avamorris",
      icon: "Twitter",
    },
    {
      id: "instagram",
      name: "Instagram",
      url: "https://instagram.com/avamarketing",
      icon: "ExternalLink",
    },
  ],
};

export const categories = [
  { id: "all", label: "All Projects" },
  { id: "seo", label: "SEO" },
  { id: "smm", label: "Social Media" },
  { id: "ads", label: "Paid Ads" },
  { id: "branding", label: "Branding" },
];

export const projects: Project[] = [
  {
    id: "project1",
    title: "E-commerce SEO Growth Campaign",
    description:
      "Scaled an e-commerce store from 12K/mo to 85K/mo using technical SEO, keyword optimization, and strategic content planning.",
    detailedDescription:
      "A comprehensive SEO campaign focused on technical optimizations, content strategy, and data-driven decision making. The project involved complete site audit, competitor analysis, and ongoing performance monitoring.",
    technologies: [
      "SEO",
      "Content Strategy",
      "Analytics",
      "Technical SEO",
      "Keyword Research",
    ],
    imageUrl: ProjectOne,
    demoUrl: "https://marketing-demo1.example.com",
    githubUrl: "",
    featured: true,
    category: "seo",
    stats: [
      { label: "Monthly Growth", value: "708%" },
      { label: "Organic Traffic", value: "+320%" },
      { label: "Conversion Rate", value: "+45%" },
      { label: "Time Frame", value: "6 Months" },
    ],
    challenges: [
      "Low organic visibility and poor site structure",
      "Inadequate keyword targeting and content gaps",
      "Slow page loading speeds and mobile optimization issues",
    ],
    solutions: [
      "Implemented comprehensive technical SEO audit and fixes",
      "Developed keyword-rich content strategy with pillar pages",
      "Optimized site architecture and internal linking",
    ],
    results: [
      "Revenue increased from $12K to $85K per month",
      "Organic traffic grew by 320% within 6 months",
      "Achieved #1 ranking for 15+ competitive keywords",
    ],
    keyFeatures: [
      "Complete technical SEO overhaul",
      "Data-driven content strategy",
      "Regular performance reporting",
      "Competitor analysis and gap identification",
    ],
  },
  {
    id: "project2",
    title: "Instagram Brand Growth",
    description:
      "Grew a lifestyle brand's Instagram page from 3K to 50K followers organically in 6 months.",
    detailedDescription:
      "Strategic Instagram growth campaign focusing on content optimization, audience engagement, and brand storytelling. Implemented a consistent posting schedule with data-backed content decisions.",
    technologies: [
      "Instagram Strategy",
      "Reels",
      "Brand Identity",
      "Content Calendar",
      "Analytics",
    ],
    imageUrl: ProjectTwo,
    githubUrl: "",
    featured: true,
    category: "smm",
    stats: [
      { label: "Follower Growth", value: "1567%" },
      { label: "Engagement Rate", value: "8.2%" },
      { label: "Reach", value: "500K+" },
      { label: "Time Frame", value: "6 Months" },
    ],
    challenges: [
      "Low follower count and engagement rates",
      "Inconsistent brand messaging",
      "Poor content strategy and posting schedule",
    ],
    solutions: [
      "Developed brand storytelling framework",
      "Implemented data-driven content calendar",
      "Created engaging Reels strategy",
    ],
    results: [
      "Grew from 3K to 50K+ organic followers",
      "Increased engagement rate from 1.2% to 8.2%",
      "Generated 500K+ monthly reach",
    ],
    keyFeatures: [
      "Strategic content calendar",
      "Reels optimization strategy",
      "Audience engagement framework",
      "Performance analytics dashboard",
    ],
  },
  {
    id: "project3",
    title: "Google Ads Conversion Boost",
    description:
      "Optimized ad campaigns leading to a 40% reduction in CPA and a 65% increase in conversions.",
    detailedDescription:
      "Complete Google Ads campaign overhaul focusing on audience targeting, ad copy optimization, and landing page improvements. Implemented advanced tracking and conversion optimization techniques.",
    technologies: [
      "Google Ads",
      "A/B Testing",
      "Landing Pages",
      "Conversion Tracking",
      "Audience Targeting",
    ],
    imageUrl: ProjectThree,
    demoUrl: "https://ads-demo.example.com",
    githubUrl: "",
    featured: false,
    category: "ads",
    stats: [
      { label: "CPA Reduction", value: "40%" },
      { label: "Conversion Increase", value: "65%" },
      { label: "ROAS", value: "450%" },
      { label: "Time Frame", value: "3 Months" },
    ],
    challenges: [
      "High cost per acquisition and low ROAS",
      "Poor audience targeting and segmentation",
      "Ineffective ad copy and landing pages",
    ],
    solutions: [
      "Implemented detailed audience segmentation",
      "Created A/B testing framework for ads",
      "Optimized landing pages for conversions",
    ],
    results: [
      "Reduced CPA by 40%",
      "Increased conversions by 65%",
      "Achieved 450% ROAS",
      "Improved quality score across all campaigns",
    ],
    keyFeatures: [
      "Advanced audience segmentation",
      "Comprehensive A/B testing framework",
      "Conversion tracking implementation",
      "Performance optimization algorithms",
    ],
  },
  {
    id: "project4",
    title: "Brand Identity Makeover",
    description:
      "Created a refreshed brand identity including color palette, typography, and market positioning.",
    detailedDescription:
      "Complete brand identity overhaul including visual design, messaging strategy, and market positioning. Developed comprehensive brand guidelines and assets for consistent implementation.",
    technologies: [
      "Branding",
      "Content Strategy",
      "Design",
      "Market Research",
      "Visual Identity",
    ],
    imageUrl: ProjectFour,
    featured: false,
    category: "branding",
    stats: [
      { label: "Brand Recognition", value: "+60%" },
      { label: "Market Position", value: "Improved" },
      { label: "Customer Loyalty", value: "+35%" },
      { label: "Project Duration", value: "2 Months" },
    ],
    challenges: [
      "Outdated brand image and messaging",
      "Inconsistent brand application across platforms",
      "Weak market positioning and differentiation",
    ],
    solutions: [
      "Developed modern visual identity system",
      "Created comprehensive brand guidelines",
      "Established clear market positioning strategy",
    ],
    results: [
      "Increased brand recognition by 60%",
      "Improved customer loyalty by 35%",
      "Established strong market differentiation",
      "Created scalable brand assets",
    ],
    keyFeatures: [
      "Complete visual identity system",
      "Brand guidelines documentation",
      "Market positioning framework",
      "Cross-platform implementation strategy",
    ],
  },
  {
    id: "project5",
    title: "Social Media Automation",
    description:
      "Implemented content automation tools to streamline publishing across multiple platforms.",
    detailedDescription:
      "Developed and implemented a social media automation system to streamline content creation, scheduling, and publishing across multiple platforms, saving time and improving consistency.",
    technologies: [
      "Automation Tools",
      "Content Calendar",
      "SMM",
      "Analytics",
      "Scheduling",
    ],
    imageUrl: ProjectFive,
    featured: false,
    category: "smm",
    stats: [
      { label: "Time Saved", value: "70%" },
      { label: "Content Consistency", value: "100%" },
      { label: "Platforms Managed", value: "5+" },
      { label: "Implementation", value: "4 Weeks" },
    ],
    challenges: [
      "Manual content scheduling was time-consuming",
      "Inconsistent posting across platforms",
      "Lack of centralized content management",
    ],
    solutions: [
      "Implemented automation tools and workflows",
      "Created centralized content calendar",
      "Developed approval and scheduling processes",
    ],
    results: [
      "Saved 70% of time on content management",
      "Achieved 100% posting consistency",
      "Improved content quality and timing",
      "Scaled to manage 5+ platforms efficiently",
    ],
    keyFeatures: [
      "Automated scheduling system",
      "Centralized content calendar",
      "Multi-platform management",
      "Performance analytics integration",
    ],
  },
  {
    id: "project6",
    title: "YouTube Marketing Strategy",
    description:
      "Developed a content plan resulting in 200% channel growth and increased watch-time.",
    detailedDescription:
      "Comprehensive YouTube channel growth strategy focusing on content optimization, SEO, and audience engagement. Implemented data-driven approach to video creation and promotion.",
    technologies: [
      "YouTube SEO",
      "Video Strategy",
      "Thumbnail Design",
      "Analytics",
      "Audience Growth",
    ],
    imageUrl: ProjectSix,
    featured: true,
    category: "smm",
    stats: [
      { label: "Channel Growth", value: "200%" },
      { label: "Watch Time", value: "+180%" },
      { label: "Subscriber Growth", value: "+250%" },
      { label: "Time Frame", value: "5 Months" },
    ],
    challenges: [
      "Low channel growth and subscriber count",
      "Poor video SEO and discoverability",
      "Inconsistent content quality and upload schedule",
    ],
    solutions: [
      "Developed data-driven content strategy",
      "Implemented YouTube SEO optimization",
      "Created engaging thumbnail and title framework",
    ],
    results: [
      "Achieved 200% channel growth",
      "Increased watch time by 180%",
      "Grew subscribers by 250%",
      "Improved video ranking and discoverability",
    ],
    keyFeatures: [
      "YouTube SEO optimization",
      "Content strategy framework",
      "Thumbnail design system",
      "Audience engagement tactics",
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "exp1",
    role: "Senior Digital Marketing Consultant",
    company: "GrowthLab Agency",
    duration: "2021 - Present",
    description:
      "Lead marketing strategies for 20+ brands focusing on SEO, ads, and social media campaigns. Achieved multiple 6-figure revenue milestones for clients.",
    technologies: ["SEO", "Google Ads", "Meta Ads", "Analytics"],
    companyUrl: "https://growthlab.example.com",
  },
  {
    id: "exp2",
    role: "Digital Marketing Specialist",
    company: "CreativeBoost Media",
    duration: "2018 - 2021",
    description:
      "Managed SEO, PPC, and branding campaigns while collaborating with content and design teams.",
    technologies: ["PPC", "Branding", "Strategy"],
    companyUrl: "https://creativeboost.example.com",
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

export const skillsTitles = {
  frontend: "Marketing Skills",
  backend: "Analytics & Ads",
  design: "Branding & Design",
  other: "Tools & Platforms",
};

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

export const skills: Skill[] = [
  { id: "skill1", name: "SEO", category: "frontend", level: 5 },
  { id: "skill2", name: "Google Ads", category: "backend", level: 4 },
  { id: "skill3", name: "Meta Ads", category: "backend", level: 4 },
  { id: "skill4", name: "Content Strategy", category: "frontend", level: 5 },
  { id: "skill5", name: "Branding", category: "design", level: 4 },
  { id: "skill6", name: "YouTube SEO", category: "frontend", level: 4 },
  { id: "skill7", name: "Analytics", category: "backend", level: 5 },
  { id: "skill8", name: "Canva", category: "design", level: 5 },
  { id: "skill9", name: "Mailchimp", category: "other", level: 4 },
  { id: "skill10", name: "HubSpot", category: "other", level: 3 },
];

export const education: Education[] = [
  {
    id: "edu1",
    degree: "Master of Digital Marketing",
    institution: "New York University",
    duration: "2017 - 2019",
    description:
      "Specialized in content strategy, paid advertising, and analytics.",
  },
  {
    id: "edu2",
    degree: "Bachelor in Business Administration",
    institution: "University of Florida",
    duration: "2013 - 2017",
    description: "Focused on marketing, psychology, and consumer behavior.",
  },
];

// Keeping your structure
export const googleFormIds = {
  name: "your-entry-id",
  email: "your-entry-id",
  message: "your-entry-id",
  formId: "your-form-id",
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
