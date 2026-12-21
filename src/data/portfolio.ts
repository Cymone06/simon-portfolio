export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "Full Stack" | "Frontend & UI" | "Mobile & Systems";
  tech: string[];
  gradient: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  highlights: string[];
  caseStudy: {
    challenge: string;
    solution: string;
    outcome: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
}

export interface SkillCategory {
  title: string;
  accent: string;
  items: { name: string; level: string }[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  context: string;
}

export const PROFILE = {
  name: "Simon Onyango Oluoch",
  shortName: "Simon Oluoch",
  handle: "Cymone06",
  title: "Full Stack Developer & Creative Designer",
  location: "Kisumu, Kenya",
  availability: "Open to freelance projects & collaboration",
  email: "oluochsimon88@gmail.com",
  tagline:
    "I build beautiful, functional, and user-centered digital experiences with clean code and thoughtful design.",
  bio: [
    "I'm a Full Stack Developer and Creative Designer based in Kisumu, Kenya, passionate about turning bold ideas into fast, accessible, and visually memorable web applications.",
    "Currently studying Information Communication Technology at Seme Technical Vocational College, I've been active in coding clubs and hackathons since high school—always exploring new frameworks, sharpening my craft, and helping businesses launch their digital presence.",
  ],
  education: {
    program: "Information Communication Technology (ICT)",
    institution: "Seme Technical Vocational College",
    location: "Kisumu, Kenya",
    status: "In Progress",
  },
  stats: [
    { label: "Focus", value: "Full Stack & UI" },
    { label: "Based In", value: "Kisumu, KE" },
    { label: "Services", value: "7+ Offerings" },
    { label: "Availability", value: "Freelance / Collab" },
  ],
  socials: {
    portfolio: "https://cymone-404.vercel.app/",
    company: "https://aura-digital-hub.vercel.app/services",
    github: "https://github.com/Cymone06",
    linkedin: "https://www.linkedin.com/in/cymone-lopez-62a061397",
    x: "https://x.com/oluochsimon88",
    instagram: "https://www.instagram.com/cymone.lopez.77",
    facebook: "https://www.facebook.com/cymone.lopez.77",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    accent: "from-cyan-400 to-blue-500",
    items: [
      { name: "JavaScript", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
    ],
  },
  {
    title: "Backend & Databases",
    accent: "from-violet-400 to-fuchsia-500",
    items: [
      { name: "Node.js", level: "Advanced" },
      { name: "PHP", level: "Intermediate" },
      { name: "Python", level: "Intermediate" },
      { name: "MongoDB", level: "Advanced" },
      { name: "PostgreSQL", level: "Intermediate" },
    ],
  },
  {
    title: "Tools & DevOps",
    accent: "from-amber-400 to-rose-500",
    items: [
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "Docker", level: "Intermediate" },
      { name: "Vercel", level: "Advanced" },
      { name: "UI/UX & Graphic Design", level: "Advanced" },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Web Development",
    description: "Responsive, SEO-optimized, fast-loading websites tailored to convert.",
    icon: "globe",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Full Stack Development",
    description: "End-to-end frontend, backend, database design, API integration & cloud deploy.",
    icon: "layers",
    gradient: "from-violet-500/20 to-fuchsia-500/20",
  },
  {
    title: "Mobile App Development",
    description: "Cross-platform mobile experiences built for iOS and Android.",
    icon: "smartphone",
    gradient: "from-emerald-500/20 to-cyan-500/20",
  },
  {
    title: "UI/UX Design",
    description: "Wireframing, interactive prototyping, and cohesive design systems.",
    icon: "palette",
    gradient: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Graphic Design",
    description: "Brand logos, social banners, event flyers, and print-ready business cards.",
    icon: "pen-tool",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    title: "IT, Repair & Networking",
    description: "Hardware repair, maintenance, upgrades, structured cabling & wireless setup.",
    icon: "cpu",
    gradient: "from-indigo-500/20 to-violet-500/20",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "aura-digital-hub",
    title: "Aura Digital Hub",
    subtitle: "Digital Agency & Service Booking Platform",
    description:
      "My flagship digital services platform offering Web & Full Stack Development, UI/UX & Graphic Design, Mobile Apps, IT Networking, and guided Kenyan online citizen services (HELB, KRA, NHIF, eCitizen).",
    category: "Full Stack",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    gradient: "from-violet-600 via-fuchsia-600 to-pink-500",
    liveUrl: "https://aura-digital-hub.vercel.app/services",
    repoUrl: "https://github.com/Cymone06",
    featured: true,
    highlights: [
      "Transparent service catalog & instant booking flow",
      "Responsive mobile-first UI with high Lighthouse scores",
    ],
    caseStudy: {
      challenge:
        "Local clients needed a single, trustworthy place to browse transparent pricing for software, design, IT repair, and e-government services without back-and-forth messaging.",
      solution:
        "Designed a structured service catalog in Next.js and TypeScript with clear deliverables, mobile-first navigation, and direct booking triggers.",
      outcome:
        "Streamlined client onboarding for Aura Digital Hub and established a fast, shareable storefront on Vercel.",
    },
  },
  {
    id: "cymone-portfolio-v1",
    title: "Cymone Creative Portfolio",
    subtitle: "Personal Brand & Developer Showcase",
    description:
      "A sleek personal showcase highlighting my software engineering projects, design work, and direct client inquiry channels deployed on Vercel.",
    category: "Frontend & UI",
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    liveUrl: "https://cymone-404.vercel.app/",
    repoUrl: "https://github.com/Cymone06",
    featured: true,
    highlights: [
      "Custom motion choreography & responsive layout",
      "Integrated social & direct contact channels",
    ],
    caseStudy: {
      challenge:
        "Communicating both full-stack engineering depth and creative graphic/UI design capabilities in one cohesive interface.",
      solution:
        "Built a modular React + Next.js architecture with interactive filtering, print-ready CV export, and clean typographic hierarchy.",
      outcome:
        "Created a fast, accessible personal hub connecting recruiters and freelance clients directly to projects and services.",
    },
  },
  {
    id: "campus-connect-portal",
    title: "Campus Connect & Hackathon Hub",
    subtitle: "Student Collaboration & Event Tracker",
    description:
      "A full-stack web app concept built for tech clubs and hackathons to coordinate team formation, project submissions, and peer code reviews.",
    category: "Full Stack",
    tech: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    repoUrl: "https://github.com/Cymone06",
    highlights: [
      "Role-based team matching & project showcase",
      "RESTful API with MongoDB persistence",
    ],
    caseStudy: {
      challenge:
        "Student hackathon teams often struggle to match frontend, backend, and design skills quickly during short weekend events.",
      solution:
        "Architected a skill-tagged team board backed by Node.js and MongoDB so participants can form balanced squads and submit demos.",
      outcome:
        "Reduced team-formation friction and gave student clubs a reusable template for coding club showcases.",
    },
  },
  {
    id: "netpulse-it-toolkit",
    title: "NetPulse IT & Service Desk",
    subtitle: "Repair Ticket & Network Audit Dashboard",
    description:
      "Lightweight service management system for tracking computer repairs, hardware upgrades, and local network installation checklists.",
    category: "Mobile & Systems",
    tech: ["TypeScript", "PostgreSQL", "PHP", "Docker"],
    gradient: "from-amber-500 via-orange-600 to-rose-600",
    repoUrl: "https://github.com/Cymone06",
    highlights: [
      "Dockerized backend with PostgreSQL schema",
      "Status tracking for hardware & cabling jobs",
    ],
    caseStudy: {
      challenge:
        "Tracking multi-step hardware diagnostics, component upgrades, and structured cabling tasks in spreadsheets led to missed updates.",
      solution:
        "Built a containerized ticket and checklist tracker with PostgreSQL persistence and clear status stages.",
      outcome:
        "Improved turnaround visibility for repair and networking jobs with reproducible Docker deployments.",
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "aura-founder",
    role: "Founder & Full Stack Developer",
    organization: "Aura Digital Hub",
    location: "Kisumu, Kenya",
    period: "2024 — Present",
    type: "Venture & Freelance",
    description:
      "Leading end-to-end web, mobile, and brand design delivery for local businesses and individuals, alongside IT consulting and e-government service assistance.",
    achievements: [
      "Designed and launched the Aura Digital Hub service platform on Vercel",
      "Delivered responsive websites, brand identities, and full-stack apps for clients",
      "Provided computer repair, upgrades, and wireless network setups",
    ],
  },
  {
    id: "stvc-ict",
    role: "ICT Student & Hackathon Builder",
    organization: "Seme Technical Vocational College",
    location: "Kisumu, Kenya",
    period: "2023 — Present",
    type: "Education & Community",
    description:
      "Studying Information Communication Technology while building real-world software products, collaborating in coding clubs, and competing in hackathons.",
    achievements: [
      "Applying full-stack TypeScript, React, Node.js, Python, and SQL in practical builds",
      "Collaborating with peers on hackathon prototypes and open-source GitHub repos",
    ],
  },
  {
    id: "highschool-clubs",
    role: "Coding Club Member & Tech Enthusiast",
    organization: "High School Coding & Innovation Club",
    location: "Kenya",
    period: "2021 — 2023",
    type: "Early Leadership",
    description:
      "Discovered a passion for programming and visual design, participating in student hackathons and helping classmates learn foundational web technologies.",
    achievements: [
      "Built early HTML, CSS, JavaScript, and PHP projects for school events",
      "Mentored peers on Git workflows and responsive web design basics",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Simon delivered our business website ahead of schedule with a clean mobile layout and fast load times. Communication was clear from wireframe to launch.",
    author: "Kevin Ochieng",
    role: "Small Business Owner, Kisumu",
    context: "Web Development",
  },
  {
    id: "t2",
    quote:
      "During our college hackathon, Simon stepped up to connect the React frontend with our backend API and polished the UI so our demo stood out.",
    author: "Faith Achieng",
    role: "ICT Peer & Hackathon Teammate",
    context: "Full Stack Collaboration",
  },
  {
    id: "t3",
    quote:
      "From brand flyers to our office Wi-Fi setup and PC upgrades, Aura Digital Hub handled everything reliably and professionally.",
    author: "Brian Otieno",
    role: "Operations Lead",
    context: "Design & IT Support",
  },
];
