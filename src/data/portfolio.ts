export type SkillCategory = 'Frontend' | 'Backend & Tools' | 'Exploring';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  focus: string;
  usage: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl?: string;
  role: string;
}

export interface JourneyItem {
  id: string;
  period: string;
  type: 'Founder' | 'Learning' | 'Education';
  title: string;
  organization: string;
  location: string;
  summary: string;
  focus: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialScope: string;
  summary: string;
  topics: string[];
  curriculumUrl: string;
}

export const PROFILE = {
  brand: 'SalamDev',
  name: 'Abdulsalam',
  website: 'https://salam.dev',
  displayDomain: 'salam.dev',
  role: 'Software Engineer & Founder',
  location: 'Nigeria',
  email: 'adedayoademola171@gmail.com',
  whatsappDisplay: '09157286254',
  availability: 'Available for collaborations, internships & select product roles',
  portrait: '/src/assets/images/abdulsalam_portrait_1797669816353.jpg',
  portraitAlt: 'Editorial studio portrait of Abdulsalam, software engineer and founder of CoreStack Digital',
  socials: {
    github: 'https://github.com/mywebsite-web',
    x: 'https://x.com/SalamDev_',
    linkedin: 'https://linkedin.com/in/salamdev',
    whatsapp: 'https://wa.me/2349157286254',
  },
  coreStackUrl: 'https://corestack-digital-nine.vercel.app/',
} as const;

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'certifications', label: 'Certifications' },
] as const;

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    focus: 'Semantic Markup',
    usage: 'Accessible document structure, SEO-friendly semantics, and clean standards-compliant templates.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    focus: 'Layout & Visual Craft',
    usage: 'Responsive grid and flexbox layouts, custom design systems, fluid typography, and smooth motion.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    focus: 'Core Language',
    usage: 'Modern ES6+ application logic, asynchronous data flows, DOM architecture, and problem solving.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    focus: 'UI Engineering',
    usage: 'Component-driven interfaces, hooks-based state management, and fast single-page web applications.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    focus: 'Type Safety',
    usage: 'Predictable interfaces, safer refactoring, and maintainable codebases across growing products.',
  },

  // Backend & Tools
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Backend & Tools',
    focus: 'App Infrastructure',
    usage: 'Authentication, hosting, and rapid backend foundations for shipping full-featured web products.',
  },
  {
    id: 'firestore',
    name: 'Firestore',
    category: 'Backend & Tools',
    focus: 'Cloud Database',
    usage: 'Structured NoSQL document modeling, real-time synchronization, and scalable client-side queries.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Backend & Tools',
    focus: 'Version Control',
    usage: 'Clean commit workflows, branching strategies, and disciplined code history management.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Backend & Tools',
    focus: 'Collaboration',
    usage: 'Repository management, code reviews, issue tracking, and automated deployment pipelines.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & Tools',
    focus: 'Server Runtime',
    usage: 'Building lightweight backend tooling, REST endpoints, and JavaScript server-side workflows.',
  },

  // Exploring
  {
    id: 'solana',
    name: 'Solana',
    category: 'Exploring',
    focus: 'High-Speed Chain',
    usage: 'Studying Solana architecture, wallet interactions, and fast low-fee decentralized applications.',
  },
  {
    id: 'blockchain',
    name: 'Blockchain Development',
    category: 'Exploring',
    focus: 'Distributed Systems',
    usage: 'Learning smart contract fundamentals, on-chain state models, and cryptographic verification.',
  },
  {
    id: 'web3',
    name: 'Web3',
    category: 'Exploring',
    focus: 'Decentralized Web',
    usage: 'Exploring user-owned digital infrastructure, open protocols, and emerging decentralized products.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'learnora',
    index: '01',
    title: 'Learnora',
    category: 'AI & EdTech Product',
    year: '2025',
    role: 'Creator & Engineer',
    summary:
      'An AI-powered academic companion designed to help Nigerian university students study smarter.',
    description:
      'Learnora was built around a problem I experienced firsthand as a university student: navigating dense course outlines, preparing for exams under tight schedules, and making sense of fragmented study materials. It brings guided study workflows, structured clarity, and modern web ergonomics together in one focused companion tailored to Nigerian university contexts.',
    highlights: [
      'Student-first interface designed for fast reading on mobile and desktop screens',
      'AI-assisted study support structured around real university coursework',
      'Focused, distraction-free experience built for consistent exam preparation',
    ],
    technologies: ['React', 'TypeScript', 'CSS', 'AI Workflows'],
    image: '/assets/aistudio/Learnora_-_Turn_what_you_have_into_what_you_know_-_Google_Chrome_11_2_2026_9_27_35_AM__1__bdd9ae88.png',
    imageAlt: 'Screenshot of the Learnora AI study workspace showing dashboard, flashcards, practice questions, review queue, and Nora AI tutor',
    liveUrl: 'https://learnora.ai.studio/',
  },
  {
    id: 'corestack-digital',
    index: '02',
    title: 'CoreStack Digital',
    category: 'Technology Company',
    year: '2025',
    role: 'Founder',
    summary:
      'My technology company, founded to build and own useful digital products.',
    description:
      'CoreStack Digital is the product studio and technology company I founded to turn practical ideas into durable, independently owned digital software. Rather than treating engineering as isolated experiments, CoreStack provides the vision, design standards, and long-term home for products aimed at solving real problems across education, productivity, and everyday digital life.',
    highlights: [
      'Clear brand foundation centered on owning and shipping practical software products',
      'Modern, responsive web presence communicating product focus and engineering rigor',
      'Platform for incubating future tools, experiments, and collaborative builds',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Firebase'],
    image: '/assets/aistudio/CoreStack_Digital___Building_Digital_Solutions_That_Scale_-_Google_Chrome_12_19_2026_9_54_38_AM_2451661f.png',
    imageAlt: 'Screenshot of the CoreStack Digital website showcasing the tagline Building Technology That Solves Real Problems and its product ecosystem including Learnora and GetItDone',
    liveUrl: 'https://corestack-digital-nine.vercel.app/',
  },
  {
    id: 'fasa-e-resources',
    index: '03',
    title: 'FASA E-Resources Portal',
    category: 'Academic Platform',
    year: '2024',
    role: 'Frontend Developer',
    summary:
      'A digital academic resource platform built for university faculty students.',
    description:
      'Built to streamline how faculty students locate, browse, and organize academic materials, the FASA E-Resources Portal replaces scattered chat links and lost files with a structured, searchable digital hub. The emphasis was placed on fast navigation, clear academic hierarchy, and reliable usability across everyday student devices.',
    highlights: [
      'Organized academic resource directory built for quick discovery by faculty students',
      'Responsive, lightweight interface engineered for accessible reading on any screen',
      'Clean information architecture designed around semester coursework and archives',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Firestore'],
    image: '/assets/aistudio/Faculty_of_Arts_Students__Asso___Google_AI_Studio_-_Google_Chrome_12_19_2026_9_57_05_AM_08a97cbf.png',
    imageAlt: 'Screenshot of the FASA E-Resources Portal for the Faculty of Arts Students Association at FUOYE showing academic archive, departments, course files, and student dashboard',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'corestack-founder',
    period: '2025 — Present',
    type: 'Founder',
    title: 'Founder & Product Builder',
    organization: 'CoreStack Digital',
    location: 'Nigeria',
    summary:
      'Founded CoreStack Digital as an independent technology company focused on designing, building, and owning useful digital products that solve real-world problems.',
    focus: ['Product Direction', 'Frontend Architecture', 'Shipping Useful Software'],
  },
  {
    id: 'self-taught-journey',
    period: '2024 — Present',
    type: 'Learning',
    title: 'Self-Taught Software Engineering',
    organization: 'Independent Study & Product Building',
    location: 'Nigeria',
    summary:
      'Started learning frontend development in 2024 from first principles—mastering HTML, CSS, and JavaScript before expanding into React, TypeScript, Firebase, Node.js, and exploring Solana and Web3 systems.',
    focus: ['Frontend Engineering', 'Backend Foundations', 'Web3 Exploration'],
  },
  {
    id: 'fuoye',
    period: 'Ongoing',
    type: 'Education',
    title: 'Undergraduate Studies',
    organization: 'Federal University Oye-Ekiti (FUOYE)',
    location: 'Ekiti State, Nigeria',
    summary:
      'Pursuing my university degree while applying technical curiosity directly to campus-focused products like Learnora and the FASA E-Resources Portal.',
    focus: ['Academic Growth', 'Student Impact', 'Applied Problem Solving'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'rwd',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    credentialScope: 'HTML & CSS Foundations',
    summary:
      'Covered semantic HTML5, modern CSS layout systems including Flexbox and Grid, accessibility best practices, typography, and fluid responsive design across viewports.',
    topics: ['Semantic HTML', 'CSS Grid & Flexbox', 'Accessibility', 'Responsive Layouts'],
    curriculumUrl: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
  },
  {
    id: 'js-dsa',
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    credentialScope: 'Core JavaScript & Logic',
    summary:
      'Focused on foundational JavaScript syntax, ES6+ features, regular expressions, functional programming, object-oriented design, and algorithmic problem solving.',
    topics: ['ES6+ JavaScript', 'Data Structures', 'Algorithms', 'Functional Programming'],
    curriculumUrl: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/',
  },
  {
    id: 'frontend-libs',
    title: 'Front End Development Libraries',
    issuer: 'freeCodeCamp',
    credentialScope: 'Modern UI Frameworks',
    summary:
      'Developed hands-on fluency building interactive interfaces using component-based architecture, state management patterns, styling libraries, and reusable frontend workflows.',
    topics: ['React', 'State Management', 'Component Design', 'UI Architecture'],
    curriculumUrl: 'https://www.freecodecamp.org/learn/front-end-development-libraries/',
  },
];
