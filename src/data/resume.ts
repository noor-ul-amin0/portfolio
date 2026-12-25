// Resume Data Types
export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  dateOfBirth: string;
  nationality: string;
  github?: string;
  linkedin?: string;
  website?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  companyEmail?: string;
  companyWebsite?: string;
  products: ExperienceProduct[];
}

export interface ExperienceProduct {
  name: string;
  url?: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  website?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Language {
  name: string;
  level: string;
  isNative: boolean;
}

export interface ResumeData {
  personal: PersonalInfo;
  about: string;
  experience: Experience[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  languages: Language[];
}

// Years since the first professional role (Aug 2020), counted in full years
const CAREER_START = new Date(2020, 7, 1);

function getYearsOfExperience(now = new Date()): number {
  const years = now.getFullYear() - CAREER_START.getFullYear();
  return now.getMonth() >= CAREER_START.getMonth() ? years : years - 1;
}

export const yearsOfExperience = getYearsOfExperience();

// Resume Data
export const resumeData: ResumeData = {
  personal: {
    name: "Noor Ul Amin",
    title: "Senior Full Stack & GenAI Engineer",
    email: "noorawan444@gmail.com",
    phone: "+92 332 2696097",
    whatsapp: "+923322696097",
    location: "Islamabad, Pakistan",
    dateOfBirth: "01/04/1996",
    nationality: "Pakistani",
    github: "https://github.com/noor-ul-amin0",
    linkedin: "https://www.linkedin.com/in/noor-ul-amin/",
  },

  about: `Senior Full Stack & GenAI Engineer with ${yearsOfExperience}+ years of experience designing and delivering scalable SaaS and AI-powered applications for enterprise clients. Specialized in building modern full-stack and production-grade solutions using React, TypeScript, Python, Node.js, FastAPI, Retrieval-Augmented Generation (RAG) and LLM integrations with hands-on experience deploying cloud-native applications on Microsoft Azure and GCP. Proven ability to own products end-to-end from architecture and frontend development to backend services and production deployments. Passionate about building intuitive user experiences, solving complex business problems, and delivering high-quality software in fast-paced international teams.`,

  experience: [
    {
      id: "vresolve",
      company: "vResolve",
      role: "Software Developer",
      location: "Islamabad, Pakistan",
      startDate: "Aug 2026",
      endDate: "Present",
      current: true,
      companyWebsite: "https://vresolve.io/",
      products: [
        {
          name: "Abareez RMS",
          url: "https://www.abareez.com/",
          description:
            "Multi-Tenant Restaurant Management System · Client: Abareez Holdings, KSA",
          achievements: [
            "Developed backend services for a multi-branch, multi-tenant platform that runs a restaurant end to end: front of house, kitchen, stock, purchasing, bookings, audits and tax invoicing.",
            "POS System: billing with discounts, surcharges, tips and VAT; multi-tender payments; split, merge and move bills; offline-ready order sync.",
            "Kitchen Display (KDS): real-time kitchen tickets, station screens, expo pass and runner hand-off, bump-bar keypads and kitchen/bar slip printing.",
            "Inventory System: ingredients, recipes and sub-recipes, purchase orders, goods receipts, transfers, requests, wastage, stock takes, FIFO batches and month-end close on an immutable stock ledger.",
            "Tax & Reporting: ZATCA e-invoicing (Saudi tax authority) and sales, end-of-day, menu-performance, inventory and cost reports.",
            "Ordering: dine-in, takeaway and QR self-ordering from the table, with dish options, held items, course-by-course service and void / service-recovery controls.",
            "Reservations: public online booking page, availability by service period and turn time, guest profiles, no-show tracking and booking reports.",
            "Host & Seating: live floor plan with floors, zones and table status, walk-in seating, table combinations and a waitlist.",
            "Menu Management: menus per channel and branch, categories, dish options, featured sections, auto sold-out from stock, and bulk CSV import/export.",
            "Roles & Permissions: permission-based access control (RBAC), company- and branch-level scopes, PIN login and a full audit trail.",
            "Approvals: configurable multi-step approval workflows with signing levels and cost centers for purchasing and stock requests.",
            "Audits & Inspections: checklists, scored inspections, schedules and corrective actions.",
          ],
          techStack: [
            "TypeScript",
            "Node.js",
            "NestJS",
            "PostgreSQL",
            "TypeORM",
            "Socket.IO",
            "JWT",
            "Jest",
            "Docker",
            "AWS (EC2, ECR, S3)",
            "Nginx",
            "Swagger",
          ],
        },
        {
          name: "MoovieMe",
          url: "https://moovieme.ai/",
          description: "AI-Powered Video Storytelling & Reel Creation Platform",
          achievements: [
            "Developed backend services for an AI-powered platform that helps users turn raw video footage into compelling movies and short-form reels through automated moment selection and scene sequencing.",
            "Built multimodal AI pipelines using Gemini on Vertex AI for video analysis, audio transcription, key-moment detection, and narrative sequencing.",
            "Developed asynchronous media-processing workflows using Celery, Redis, and FFmpeg for clip extraction, trimming, and thumbnail generation.",
            "Designed and validated a serverless migration POC using Cloud Run and Cloud Tasks, independently scaling AI and media workloads with concurrency controls and retry handling.",
            "Implemented AI-assisted clip refinement and recommendations for transitions, visual filters, and background music, supporting user review and creative control.",
            "Built FastAPI services for authenticated access, project collaboration, generation quotas, and direct media uploads using signed Cloud Storage URLs.",
            "Set up a CI/CD pipeline using GitHub Actions and GCP.",
          ],
          techStack: [
            "Python",
            "FastAPI",
            "Gemini",
            "Vertex AI",
            "FFmpeg",
            "Celery",
            "Redis",
            "MongoDB Atlas",
            "Firebase Authentication",
            "Memorystore",
            "Compute Engine",
            "Cloud Run",
            "Cloud Tasks",
            "Cloud Storage",
            "Artifact Registry",
            "Docker",
            "gcloud CLI",
          ],
        },
      ],
    },
    {
      id: "emumba",
      company: "Emumba Private Limited",
      role: "Senior Software Engineer",
      location: "Islamabad, Pakistan",
      startDate: "May 2023",
      endDate: "Jul 2026",
      current: false,
      companyEmail: "noor.amin@emumba.com",
      companyWebsite: "https://emumba.com/",
      products: [
        {
          name: "FEMSA AI Assistant",
          description: "Enterprise GenAI Platform",
          achievements: [
            "Designed and developed a production-grade Retrieval-Augmented Generation (RAG) based AI assistant for FEMSA Coca-Cola, enabling business teams across multiple countries to quickly access and understand complex business knowledge related to BI and inventory management applications.",
            "Served as the sole software engineer responsible for the end-to-end development of the application, owning both frontend and backend implementation.",
            "Built a modern full-stack application using React, TypeScript, Vite, Shadcn/UI, Tailwind CSS, Python, FastAPI, Azure OpenAI, Azure AI Search, Azure DI, Azure Blob Storage and MSSQL.",
            "Designed and implemented a Retrieval-Augmented Generation (RAG) pipeline with LLM integrations to deliver accurate, context-aware responses from enterprise knowledge bases.",
            "Developed a multilingual AI assistant supporting English, Spanish, and Portuguese for geographically distributed business teams.",
            "Designed scalable backend APIs and responsive frontend interfaces focused on performance, usability, and maintainability.",
            "Containerized the application using Docker and deployed production releases to Azure Container Apps.",
          ],
          techStack: [
            "React",
            "TypeScript",
            "Vite",
            "Shadcn/UI",
            "Tailwind CSS",
            "Python",
            "FastAPI",
            "Docker",
            "Azure Container Apps",
            "Azure OpenAI",
            "Azure AI Search",
            "Azure DI",
            "Azure Blob Storage",
            "MSSQL",
            "Retrieval-Augmented Generation (RAG)",
            "LLM Integration",
          ],
        },
        {
          name: "InterWiz AI",
          url: "https://interwiz.ai/",
          description:
            "AI Interview (Video and Phone Call) & Candidate Screening Platform",
          achievements: [
            "Engineered core interview workflows enabling adaptive, role-based AI interviews.",
            "Developed AI-powered candidate evaluation and report generation features with structured scoring and hiring recommendations.",
            "Built live coding assessment capabilities for real-time technical interviews.",
            "Implemented interview templates, question bank management, scheduling workflows, payment integration, complex onboarding flows and ATS integrations.",
            "Contributed to scalable Nx monorepo architecture and developed modular frontend components using React, TypeScript, Shadcn/UI, and TanStack Query.",
          ],
          techStack: [
            "React",
            "TypeScript",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Sequelize",
            "Nx",
            "Python",
          ],
        },
      ],
    },
    {
      id: "productbox",
      company: "ProductBox",
      role: "Full Stack Developer",
      location: "Peshawar, Pakistan",
      startDate: "Jul 2021",
      endDate: "May 2023",
      current: false,
      companyEmail: "noor.amin@productbox.dev",
      companyWebsite: "https://productbox.dev/",
      products: [
        {
          name: "Expedient VMS",
          url: "https://www.expedientvms.com/",
          description:
            "Unified platform for complete workforce management across all labour types",
          achievements: [
            "Architected scalable backend services for a multi-tenant enterprise platform.",
            "Designed secure RBAC authentication and authorization using Auth0.",
            "Built workflow-driven APIs for vendor onboarding, resource management, and approvals.",
            "Integrated real-time communication using Twilio Conversations API.",
            "Developed responsive frontend using React, Reactstrap, Redux, and Redux-Saga.",
            "Added unit and integration testing to improve system reliability.",
            "Contributed across the full product lifecycle including requirements, design reviews, development, and code reviews.",
          ],
          techStack: [
            "Node.js",
            "Express.js",
            "MySQL",
            "Sequelize",
            "React",
            "Redux",
            "Auth0",
            "Twilio",
          ],
        },
      ],
    },
    {
      id: "ngen",
      company: "Next Generation Circle (NGEN)",
      role: "MEVN Stack Developer",
      location: "Peshawar, Pakistan",
      startDate: "Aug 2020",
      endDate: "Jun 2021",
      current: false,
      companyWebsite: "https://www.nextgcircle.com/",
      products: [
        {
          name: "PlantsEra",
          description: "Full-Stack E-commerce Platform",
          achievements: [
            "Developed product catalog, cart, order, and user management system.",
            "Designed REST APIs and MongoDB schema for scalable operations.",
            "Integrated Cloudinary media pipeline for optimized image delivery.",
            "Deployed the application on Heroku.",
            "Created Swagger API documentation for APIs.",
          ],
          techStack: [
            "Vue.js",
            "Bootstrap",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Cloudinary",
            "Heroku",
          ],
        },
      ],
    },
  ],

  education: [
    {
      id: "uop",
      institution: "University of Peshawar",
      degree: "BS Computer Science",
      field: "Information and Communication Technologies",
      location: "Peshawar, Pakistan",
      startDate: "Aug 2016",
      endDate: "Aug 2020",
      website: "https://www.uop.edu.pk/",
    },
  ],

  skills: [
    {
      category: "Languages",
      skills: [
        "TypeScript",
        "JavaScript",
        "Python",
      ],
    },
    {
      category: "Frontend",
      skills: [
        "React.js",
        "Next.js",
        "Vue.js",
        "Tailwind CSS",
        "Shadcn/UI",
        "TanStack Query",
        "React Hook Form",
        "Zustand",
        "Bootstrap",
        "HTML/CSS",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "NestJS",
        "Express.js",
        "FastAPI",
      ],
    },
    {
      category: "AI",
      skills: [
        "RAG",
        "AI Agents",
        "LLMs",
        "Prompt Engineering",
        "AI Assistants",
        "Azure OpenAI",
        "Vertex AI",
      ],
    },
    {
      category: "Cloud & DevOps",
      skills: [
        "Microsoft Azure",
        "Google Cloud",
        "AWS",
        "Docker",
        "GitHub Actions",
      ],
    },
    {
      category: "Databases",
      skills: [
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Redis",
      ],
    },
  ],

  projects: [
    {
      id: "abareez-rms",
      title: "Abareez RMS",
      description: "Multi-Tenant Restaurant Management System",
      longDescription:
        "A multi-branch, multi-tenant restaurant platform covering POS, real-time kitchen display, reservations, QR ordering, inventory, approvals and ZATCA e-invoicing for Abareez Holdings in Saudi Arabia.",
      technologies: [
        "TypeScript",
        "NestJS",
        "Node.js",
        "PostgreSQL",
        "Socket.IO",
        "TypeORM",
        "Docker",
        "AWS",
      ],
      liveUrl: "https://www.abareez.com/",
      featured: true,
    },
    {
      id: "moovieme",
      title: "MoovieMe",
      description: "AI-Powered Video Storytelling & Reel Creation Platform",
      longDescription:
        "Turns raw video footage into movies and short-form reels, using multimodal Gemini pipelines on Vertex AI for key-moment detection and scene sequencing, with asynchronous media processing.",
      technologies: [
        "Python",
        "FastAPI",
        "Vertex AI",
        "Gemini",
        "Google Cloud",
        "Celery",
        "Redis",
        "FFmpeg",
        "MongoDB",
        "Docker",
      ],
      liveUrl: "https://moovieme.ai/",
      featured: true,
    },
    {
      id: "femsa-ai-assistant",
      title: "FEMSA AI Assistant",
      description: "Enterprise GenAI Platform with RAG",
      longDescription:
        "A production-grade Retrieval-Augmented Generation (RAG) based AI assistant for FEMSA Coca-Cola, enabling business teams across multiple countries to quickly access and understand complex business knowledge related to BI and inventory management applications.",
      technologies: [
        "React",
        "TypeScript",
        "Python",
        "FastAPI",
        "Azure OpenAI",
        "Azure AI Search",
        "Azure Container Apps",
        "MSSQL",
      ],
      featured: true,
    },
    {
      id: "interwiz",
      title: "InterWiz AI",
      description: "AI Interview & Candidate Screening Platform",
      longDescription:
        "AI-powered interview platform enabling adaptive, role-based interviews, live coding assessments, and automated candidate evaluations with structured scoring and hiring recommendations.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Nx",
        "TanStack Query",
        "Tailwind CSS",
      ],
      liveUrl: "https://interwiz.ai/",
      featured: false,
    },
    {
      id: "expedient-vms",
      title: "Expedient VMS",
      description: "Unified Workforce Management Platform",
      longDescription:
        "Enterprise-grade vendor management system for complete workforce management across all labour types. Includes multi-tenant architecture, RBAC authentication, real-time communication, and comprehensive workflow automation.",
      technologies: [
        "React",
        "Node.js",
        "MySQL",
        "Redux",
        "Auth0",
        "Twilio",
        "Express.js",
      ],
      liveUrl: "https://www.expedientvms.com/",
      featured: false,
    },
    {
      id: "plantsera",
      title: "PlantsEra",
      description: "Full-Stack E-commerce Platform",
      longDescription:
        "A complete e-commerce solution for a plant nursery featuring product catalog management, shopping cart, order processing, and user authentication. Built with Vue.js and Node.js with MongoDB for data persistence.",
      technologies: [
        "Vue.js",
        "Node.js",
        "MongoDB",
        "Express.js",
        "Bootstrap",
        "Cloudinary",
      ],
      featured: false,
    },
  ],

  languages: [
    { name: "Urdu", level: "Native", isNative: true },
    { name: "English", level: "Professional", isNative: false },
  ],
};

export default resumeData;
