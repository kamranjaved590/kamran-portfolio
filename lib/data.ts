// ---------------------------------------------------------------------------
// EDITABLE CONTENT — update personal details, links and projects here.
// All four projects link to their real GitHub repositories. Only Al-Madina
// Protein Farm has a live site; the others honestly show no live link yet.
// Project preview pictures are in /public/projects/. Still waiting for final site URL.
// ---------------------------------------------------------------------------

export const site = {
  name: "Kamran Javed",
  initials: "KJ",
  title: "Frontend Developer",
  headline: "Building Modern & Interactive Web Experiences.",
  subtitle: "Frontend Developer | React.js & Next.js",
  intro:
    "I am a Software Engineer passionate about building modern, responsive, and user-friendly web applications. I specialize in React.js and Next.js, focusing on clean code, reusable components, and exceptional user experiences.",
  location: "Lahore, Pakistan",
  availability: "Available for Frontend Developer opportunities",
  goal: "Frontend Developer Internship / Junior Frontend Developer",
  experience: "7–9 months of practical project development and learning",
  education: {
    degree: "BS Software Engineering",
    university: "Superior University Lahore",
    location: "Lahore, Pakistan",
  },
  github: "https://github.com/kamranjaved590",
  linkedin: "https://www.linkedin.com/in/kamran-javed-0a9706436",
  email: "kamranjaved9990@gmail.com" as string | null,
  phone: "+92 306 0555102",
  phoneHref: "tel:+923060555102",
  whatsapp: "https://wa.me/923060555102",
  cvUrl: "/Kamran-Javed-CV.pdf" as string | null,
  photoUrl: "/profile.jpg" as string | null,
  url: "https://kamran-javed-portfolio.vercel.app", // TODO: update after deployment
};

export const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

// Rotating hero role line — honest titles only.
export const roles = [
  "Frontend Developer",
  "React.js Developer",
  "Next.js Developer",
  "Responsive UI Builder",
];

// Main skills, in Kamran's specified order.
export const mainSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Next.js",
  "TailwindCSS",
  "TypeScript",
];

export type Service = {
  title: string;
  description: string;
  points: string[];
};

// Honest frontend services — only work Kamran actually offers.
export const services: Service[] = [
  {
    title: "Responsive Business Websites",
    description:
      "Fast, mobile-first websites for businesses — like the live Al-Madina Protein Farm site — with clear sections, contact options and maps/WhatsApp links.",
    points: ["Mobile-first responsive layout", "English & Urdu (RTL) support", "WhatsApp & Google Maps links"],
  },
  {
    title: "React & Next.js Web Apps",
    description:
      "Interactive frontend applications built with reusable components, clean structure and TypeScript — ready to connect to your backend or API.",
    points: ["Reusable component architecture", "REST API integration", "TypeScript for safer code"],
  },
  {
    title: "Dashboard & Admin Interfaces",
    description:
      "Clean dashboard and role-based interfaces for systems like HR tools and point-of-sale screens, designed so each user sees only what they need.",
    points: ["Role-based views", "Data presented clearly", "Consistent design system"],
  },
  {
    title: "Landing Pages That Convert",
    description:
      "Bold, modern landing pages and showcases that present a product, service or destination clearly on every screen size.",
    points: ["Strong first impression", "Clean section hierarchy", "Fast, polished UI"],
  },
];

export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Core technologies for building modern web interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "TailwindCSS", "TypeScript"],
  },
  {
    title: "Styling & UI",
    description: "Clean, responsive design systems and component libraries.",
    skills: ["Tailwind CSS", "Responsive Web Design", "shadcn/ui"],
  },
  {
    title: "State Management",
    description: "Predictable application state for interactive products.",
    skills: ["Redux", "Context API"],
  },
  {
    title: "Development Tools",
    description: "Everyday workflow tools for professional development.",
    skills: ["Git", "GitHub", "VS Code", "npm"],
  },
  {
    title: "Additional Knowledge",
    description: "Practices that keep applications fast and maintainable.",
    skills: [
      "REST API Integration",
      "Component Architecture",
      "Performance Optimization",
      "Responsive Design",
      "Debugging",
    ],
  },
];

export type Project = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  technologies: string[];
  features: string[];
  // null = no live site yet; the UI shows an honest "Link coming soon" state.
  liveUrl: string | null;
  // Every project has a real GitHub repository.
  githubUrl: string;
  accent: string;
  image: string; // project preview picture in /public/projects/
  imageAlt: string;
  overview: string;
  problem: string;
  objectives: string[];
  role: string[];
  challenges: { challenge: string; solution: string }[];
};

export const projects: Project[] = [
  {
    slug: "smarthrx",
    number: "01",
    title: "SmartHRX — AI-Powered Employee Management System",
    tagline: "Final-year team project: HR platform with AI assistant and smart attendance",
    description:
      "A final-year Software Engineering team project that brings employee management, attendance, payroll, leave, recruitment and reporting into one HR system, with an AI assistant and AI/face-verification attendance.",
    category: "Final-Year Team Project / HR Dashboard",
    technologies: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Supabase"],
    features: [
      "Employee management",
      "AI assistant / chatbot",
      "Attendance with AI/face verification",
      "Payroll management",
      "Leave management",
      "Recruitment module",
      "Reports",
      "Role-based access and interfaces",
    ],
    liveUrl: null, // No live deployment yet
    githubUrl: "https://github.com/kamranjaved590/smarthrx",
    accent: "from-emerald-600/80 via-green-600/60 to-red-600/80",
    image: "/projects/smarthrx.jpg",
    imageAlt: "SmartHRX HR dashboard preview with employees, attendance, payroll and AI assistant",
    overview:
      "SmartHRX is our final-year Software Engineering team project, built together with a teammate. It brings core HR workflows into one system — employee records, attendance with AI/face verification, payroll, leave, recruitment and reports — with an AI assistant/chatbot and role-based interfaces for different users. It is a team project, not a solo build, and it does not have a live deployment yet; the code is on GitHub.",
    problem:
      "HR work is often spread across separate files and tools for employee data, attendance, payroll and leave, which makes everyday operations slow and error-prone.",
    objectives: [
      "Centralize employee information and HR operations in one dashboard",
      "Make attendance more reliable with AI/face verification",
      "Cover payroll, leave, recruitment and reporting in the same system",
      "Give each user role an interface matched to their responsibilities",
    ],
    role: [
      "Team member on a final-year Software Engineering project, built with a teammate — not a solo project",
      "Frontend contribution: dashboards and role-based interfaces in React.js and TypeScript",
      "Reusable components with Tailwind CSS and shadcn/ui for a consistent UI across modules",
      "Responsive layouts for desktop and mobile use",
    ],
    challenges: [
      {
        challenge: "Designing one interface that serves different user roles without becoming cluttered.",
        solution: "Role-based views with shared reusable components, so each role sees only the tools it needs.",
      },
      {
        challenge: "Presenting a lot of HR data clearly across attendance, payroll and reports.",
        solution: "Clean card-based layouts with a consistent visual hierarchy and readable data presentation.",
      },
      {
        challenge: "Coordinating a large final-year system as a team so modules stay consistent.",
        solution: "Shared component patterns and a common design language across the frontend modules.",
      },
    ],
  },
  {
    slug: "al-madina-protein-farm",
    number: "02",
    title: "Al-Madina Protein Farm",
    tagline: "Bilingual business website with English & Urdu (RTL) support",
    description:
      "A professional business website for a poultry farming business, providing information about products, farming processes, and customer inquiries.",
    category: "Business Website",
    technologies: ["Next.js", "Tailwind CSS"],
    features: [
      "Responsive business website",
      "Home and About sections",
      "Farming process information",
      "Product and gallery sections",
      "Contact information",
      "WhatsApp integration",
      "Google Maps integration",
      "English and Urdu language support",
      "Right-to-left layout support for Urdu",
    ],
    liveUrl: "https://poultryfarm1.vercel.app",
    githubUrl: "https://github.com/kamranjaved590/poultryfarm1",
    accent: "from-emerald-500/80 via-green-600/60 to-emerald-700/80",
    image: "/projects/al-madina-protein-farm.jpg",
    imageAlt: "Al-Madina Protein Farm poultry farm photo with bilingual business website preview",
    overview:
      "A bilingual business website for Al-Madina Protein Farm that presents the farm's products and processes, and makes it easy for customers to inquire through WhatsApp or find the farm on Google Maps. This project is live.",
    problem:
      "Local customers needed clear information about the farm and its products in a language they are comfortable with, plus an easy way to make contact.",
    objectives: [
      "Present products, gallery and farming process professionally",
      "Support both English and Urdu readers with full RTL layout",
      "Make customer inquiries one tap away via WhatsApp",
    ],
    role: [
      "Frontend development with Next.js and Tailwind CSS",
      "English/Urdu language support with right-to-left layout handling",
      "WhatsApp and Google Maps integration",
    ],
    challenges: [
      {
        challenge: "Supporting Urdu right-to-left layout without breaking the design.",
        solution: "Direction-aware layout and spacing so the interface mirrors cleanly in Urdu mode.",
      },
      {
        challenge: "Keeping a content-rich business site fast and easy to scan.",
        solution: "Clear section structure, optimized imagery and a mobile-first responsive layout.",
      },
    ],
  },
  {
    slug: "restaurant-pos",
    number: "03",
    title: "Restaurant POS — Frontend Demo",
    tagline: "Role-based point-of-sale frontend for admin, waiter and cashier workflows",
    description:
      "A restaurant point-of-sale frontend demo with separate admin, waiter and cashier workflows. It runs on local demo data — a backend is still needed before real restaurant use.",
    category: "Frontend Demo / POS Interface",
    technologies: ["React.js", "Vite", "Tailwind CSS"],
    features: [
      "Admin workflow",
      "Waiter workflow",
      "Cashier workflow",
      "Role-based interfaces for each staff role",
      "Frontend demo running on local data",
      "Backend still required for real restaurant use",
    ],
    liveUrl: null, // No live deployment yet
    githubUrl: "https://github.com/kamranjaved590/restaurant-pos-frontend",
    accent: "from-red-600/80 via-emerald-600/60 to-green-700/80",
    image: "/projects/restaurant-pos.jpg",
    imageAlt: "Restaurant POS preview with table order screens and checkout",
    overview:
      "Restaurant POS is a frontend demo of a restaurant point-of-sale system. It shows how the interface changes for three staff roles — admin, waiter and cashier — each with its own workflow. To be clear about its scope: it is a frontend demo that runs on local data, so a backend is still needed for real orders, payments and multi-device use in an actual restaurant. There is no live deployment yet; the code is on GitHub.",
    problem:
      "Restaurant staff roles need very different screens: an admin manages the setup, a waiter works with tables and orders, and a cashier focuses on billing. One generic interface makes each job slower.",
    objectives: [
      "Design separate, focused workflows for admin, waiter and cashier roles",
      "Show the complete frontend experience using local demo data",
      "Keep the interface structure ready to connect to a backend later",
    ],
    role: [
      "Frontend development with React.js, Vite and Tailwind CSS",
      "Role-based interface design for admin, waiter and cashier workflows",
      "Local demo data structured to mirror how real POS data would flow",
    ],
    challenges: [
      {
        challenge: "Keeping three different role workflows consistent without duplicating the whole UI.",
        solution: "Shared layout and component patterns, with each role's screens showing only its own tasks.",
      },
      {
        challenge: "Making a frontend-only demo feel realistic without a backend.",
        solution: "Local demo data that follows the same shape real POS data would have, clearly labelled as a demo.",
      },
    ],
  },
  {
    slug: "travel-wanderly",
    number: "04",
    title: "Travel Wanderly — Travel Landing Page",
    tagline: "Responsive travel landing page with a destination showcase",
    description:
      "A modern travel landing page that showcases destinations through a clean, responsive user interface. It is a frontend landing page and UI project.",
    category: "Landing Page / UI",
    technologies: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    features: [
      "Travel landing page design",
      "Destination showcase sections",
      "Responsive layout for mobile and desktop",
      "Reusable UI components",
      "Modern, clean user interface",
      "Landing-page showcase only — no search, booking or API integration",
    ],
    liveUrl: null, // No live deployment yet
    githubUrl: "https://github.com/kamranjaved590/wander-wise-trek",
    accent: "from-emerald-500/80 via-green-600/60 to-red-600/80",
    image: "/projects/travel-wanderly.jpg",
    imageAlt: "Travel Wanderly landing page preview with Santorini, Bali and Alps destinations",
    overview:
      "Travel Wanderly is a frontend landing page for a travel brand: a destination showcase presented through a modern, responsive interface built with reusable components. Its scope is the landing page and user interface itself — it has no search, booking or API integration. There is no live deployment yet; the code is on GitHub.",
    problem:
      "A travel brand's first impression depends on how destinations are presented; cluttered or dated pages make visitors leave before they explore anything.",
    objectives: [
      "Present destinations in a visual, attractive showcase",
      "Keep the landing page clean, modern and easy to scan",
      "Make the layout fully responsive on mobile and desktop",
    ],
    role: [
      "Frontend development with React.js, TypeScript, Vite and Tailwind CSS",
      "Reusable components for destination cards and landing-page sections",
      "Responsive UI polish with shadcn/ui components",
    ],
    challenges: [
      {
        challenge: "Keeping the showcase visually rich without making the page feel cluttered.",
        solution: "Reusable card components with consistent spacing, imagery and clear section hierarchy.",
      },
      {
        challenge: "Making a design-heavy landing page work well on small screens.",
        solution: "Mobile-first responsive layout that stacks sections cleanly while keeping the visual impact.",
      },
    ],
  },
];

export const projectFilters = ["All", "React.js", "Next.js", "TypeScript", "Tailwind CSS"];
