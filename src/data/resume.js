/**
 * Centralized resume data for Srinithi S.
 */

export const PROFILE = {
  name: 'Srinithi S',
  initials: 'SS',
  title: 'Full-Stack & AI Systems Developer',
  subtitle: 'Undergraduate Engineering Student · Sri Eshwar College of Engineering (2024–2028)',
  availability: 'Open to Software Engineering & Full-Stack Internships',
  location: 'Tamil Nadu, India',
  phone: '9025141796',
  phoneHref: 'tel:+919025141796',
  email: 'srinithiselvam46@gmail.com',
  emailHref: 'mailto:srinithiselvam46@gmail.com',
  summary:
    'Building full-stack web applications and multi-agent AI platforms using React, Node.js, FastAPI, MongoDB, and PostgreSQL — backed by strong foundations in DSA, OOP, DBMS, and 1,500+ solved coding problems.',
  aboutParagraphs: [
    'I am a B.E. undergraduate at Sri Eshwar College of Engineering (Batch 2024–2028, currently 8.4 CGPA through the 4th semester) with a strong focus on full-stack web engineering and applied AI systems.',
    'My work spans building multi-agent healthcare referral platforms with FastAPI and React, GraphQL-enabled travel management systems with TypeScript and MongoDB, and role-based scholarship portals powered by Node.js and PostgreSQL.',
    'Alongside project development, I practice algorithmic problem solving consistently across LeetCode and SkillRack — sharpening core computer science fundamentals in Data Structures, Algorithms, Object-Oriented Programming, and Database Management Systems.',
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/srinithi6980/',
    github: 'https://github.com/Srinithi-06',
  },
  resume: {
    viewUrl: 'https://drive.google.com/file/d/1SdgREJyNCbLScxoP0UgA3cKnpT2jeu1M/view?usp=drive_link',
    previewUrl: 'https://drive.google.com/file/d/1SdgREJyNCbLScxoP0UgA3cKnpT2jeu1M/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1SdgREJyNCbLScxoP0UgA3cKnpT2jeu1M',
  },
};

export const HERO_METRICS = [
  { label: 'CGPA (4th Sem)', value: '8.4', detail: 'Sri Eshwar College' },
  { label: 'Problems Solved', value: '1,500+', detail: 'SkillRack & LeetCode' },
  { label: 'Featured Systems', value: '03', detail: 'AI, GraphQL & RBAC' },
  { label: 'Certifications', value: '06', detail: 'IIT Bombay, Oracle & more' },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    institution: 'Sri Eshwar College of Engineering',
    period: '2024 – 2028',
    score: '8.4 CGPA',
    scoreNote: '4th Semester',
    current: true,
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Nivedha Matriculation Higher Secondary School',
    period: '2023 – 2024',
    score: '94.7%',
    scoreNote: 'Board Examination',
    current: false,
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Nivedha Matriculation Higher Secondary School',
    period: '2021 – 2022',
    score: '95.2%',
    scoreNote: 'Board Examination',
    current: false,
  },
];

export const EXPERIENCE = [
  {
    id: 'todo-mern-internship',
    role: 'MERN Stack Intern',
    projectTitle: 'To-Do List Monthly Planner',
    organization: 'MERN Internship',
    period: 'Dec 2025',
    type: 'Internship',
    summary:
      'Built the Monthly Task Checklist Manager — a web-based task management application that helps users organize and track daily tasks month-wise.',
    highlights: [
      'Designed structured month-wise and day-specific task entry workflows for clear daily monitoring and completion tracking.',
      'Developed responsive checklist views using ReactJS, JavaScript, HTML, and CSS connected to a Node.js backend.',
      'Strengthened practical full-stack capabilities across both frontend (including React Native) and backend (Node.js, MySQL) fundamentals.',
    ],
    techStack: ['ReactJS', 'JavaScript', 'HTML', 'CSS', 'Node.js'],
    skillsAcquired: {
      frontend: ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'React Native'],
      backend: ['Node.js', 'MySQL'],
    },
    repoUrl: 'https://github.com/Srinithi-06/To_Do_FullStack',
  },
];

export const PROJECT_CATEGORIES = ['All', 'AI & Full-Stack', 'Full-Stack', 'Internship'];

export const PROJECTS = [
  {
    id: 'carebridge-ai',
    index: '01',
    title: 'CareBridge AI',
    tagline: 'Multi-Agent Healthcare Referral & Transfer Platform',
    category: 'AI & Full-Stack',
    date: 'July 2026',
    previewType: 'carebridge',
    summary:
      'AI-powered multi-agent healthcare platform streamlining patient referrals and inter-hospital transfers through specialized autonomous agents.',
    fullDescription:
      'CareBridge is an AI-powered multi-agent healthcare platform that streamlines patient referrals and inter-hospital transfers. The system uses specialized AI agents for hospital discovery, resource verification, and referral coordination to identify suitable hospitals based on patient requirements and available medical resources. It reduces manual coordination, prevents unconfirmed transfers, and enables faster and more efficient referral decisions.',
    highlights: [
      'Orchestrates specialized AI agents for hospital discovery, real-time resource verification, and referral coordination.',
      'Matches patients to suitable hospitals based on clinical requirements and available medical capacity.',
      'Eliminates manual coordination bottlenecks and helps prevent unconfirmed inter-hospital transfers.',
    ],
    techStack: ['ReactJS', 'Python', 'FastAPI', 'REST APIs', 'AI Agents', 'MongoDB'],
    repoUrl: 'https://github.com/Srinithi-06/CareBridge_hospital-discovery-agent',
  },
  {
    id: 'tripnest',
    index: '02',
    title: 'TripNest',
    tagline: 'Full-Stack Travel Management & Booking Platform',
    category: 'Full-Stack',
    date: 'June 2026',
    previewType: 'tripnest',
    summary:
      'Full-stack travel platform enabling destination exploration, tour package bookings, favorites, and centralized GraphQL-powered administration.',
    fullDescription:
      'TripNest is a full-stack travel management platform that enables users to explore destinations, browse tour packages, save favorite places, and book trips. The system provides a dedicated admin dashboard for managing destinations, tour packages, users, and bookings, with GraphQL-based communication between the frontend and backend.',
    highlights: [
      'End-to-end traveler workflow for exploring destinations, browsing tour packages, saving favorites, and booking trips.',
      'Dedicated administrative dashboard to manage destinations, packages, user accounts, and bookings.',
      'Structured frontend-to-backend communication leveraging GraphQL alongside TypeScript, Node.js, and MongoDB.',
    ],
    techStack: ['ReactJS', 'TypeScript', 'Node.js', 'REST APIs', 'GraphQL', 'MongoDB'],
    repoUrl: 'https://github.com/Srinithi-06/TripNest-Frontend',
  },
  {
    id: 'take-chance',
    index: '03',
    title: 'Take Chance',
    tagline: 'Role-Based Scholarship Discovery Portal',
    category: 'Full-Stack',
    date: 'Feb 2026',
    previewType: 'takechance',
    summary:
      'Centralized scholarship platform with role-based dashboards for students, college administrators, and system administrators.',
    fullDescription:
      'The platform helps college students discover verified government and private scholarships from multiple trusted platforms in one place. It includes role-based dashboards for students, college administrators, and system administrators to manage scholarship information and track participation. Students can browse scholarships, view official application links, and access guidance videos to understand the application process.',
    highlights: [
      'Aggregates verified government and private scholarships into a single discoverable interface for students.',
      'Implements three-tier role-based dashboards for students, college administrators, and system administrators.',
      'Provides official application links and step-by-step guidance videos to support student participation.',
    ],
    techStack: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'PostgreSQL', 'Git', 'GitHub'],
    repoUrl: 'https://github.com/Srinithi-06/TAKE_CHANCE',
  },
  {
    id: 'todo-planner',
    index: '04',
    title: 'To-Do List Monthly Planner',
    tagline: 'Month-Wise Daily Task Checklist Manager',
    category: 'Internship',
    date: 'Dec 2025',
    previewType: 'todo',
    summary:
      'MERN internship project for organizing and tracking daily tasks across months in a structured checklist workflow.',
    fullDescription:
      'The Monthly Task Checklist Manager is a web-based task management application that helps users organize and track their daily tasks month-wise. The system allows tasks to be added with a specific day and month, and displays them in a structured checklist format for easy monitoring and completion.',
    highlights: [
      'Day- and month-scoped task creation for clear planning across recurring monthly schedules.',
      'Structured checklist presentation built for fast daily monitoring and completion updates.',
      'Developed during the Dec 2025 MERN Internship using ReactJS, JavaScript, HTML, CSS, and Node.js.',
    ],
    techStack: ['ReactJS', 'JavaScript', 'HTML', 'CSS', 'Node.js'],
    repoUrl: 'https://github.com/Srinithi-06/To_Do_FullStack',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming & markup',
    items: ['C', 'C++', 'JavaScript', 'Java', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Technologies & Frameworks',
    subtitle: 'Web, API & mobile engineering',
    items: ['Spring Boot', 'Node.js', 'Express', 'React.js', 'React Native'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document stores',
    items: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools & Cloud',
    subtitle: 'Version control, testing & deploy',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'AWS'],
  },
  {
    id: 'concepts',
    title: 'Core CS Concepts',
    subtitle: 'Computer science foundations',
    items: ['DSA', 'OOPS', 'DBMS'],
  },
];

export const CODING_PROFILES = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    primaryLabel: 'Problems Solved',
    primaryValue: '300+',
    stats: [
      { label: 'Max Rating', value: '1,329' },
      { label: 'Global Rank', value: '811,930' },
    ],
    accent: 'amber',
    barPercent: 68,
    note: 'Consistent algorithmic problem solving & contest participation.',
    url: 'https://leetcode.com/u/srinithiselvam/',
  },
  {
    id: 'skillrack',
    platform: 'SkillRack',
    primaryLabel: 'Problems Solved',
    primaryValue: '1,200+',
    stats: [
      { label: 'Rank', value: '14,439' },
      { label: 'Track', value: 'Daily Practice' },
    ],
    accent: 'blue',
    barPercent: 88,
    note: 'High-volume structured coding practice across C, C++, Java & Python.',
    url: 'https://www.skillrack.com/faces/resume.xhtml?id=515086&key=85400a5f2514ca53c2a0daff4424deab4a6a8353',
  },
  {
    id: 'hackerrank',
    platform: 'HackerRank',
    primaryLabel: 'SQL Badge',
    primaryValue: '1 Star',
    stats: [
      { label: 'Domain', value: 'SQL' },
      { label: 'Focus', value: 'Query Foundations' },
    ],
    accent: 'emerald',
    barPercent: 40,
    note: 'Relational querying, filtering, joins, and database fundamentals.',
    url: 'https://www.hackerrank.com/profile/srinithi_06',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Design Thinking',
    issuer: 'NPTEL',
    year: '2026',
    highlight: true,
  },
  {
    title: 'Java Oracle Batch',
    issuer: 'Oracle',
    year: '2025',
    highlight: true,
  },
  {
    title: 'The Complete Java Programmer: From Scratch to Advanced',
    issuer: 'Udemy',
    year: '2025',
    highlight: false,
  },
  {
    title: 'Mastering Data Structures and Algorithms using C and C++',
    issuer: 'Udemy',
    year: '2025',
    highlight: false,
  },
  {
    title: 'Master Python with Intermediate',
    issuer: 'Udemy',
    year: '2025',
    highlight: false,
  },
  {
    title: 'C and C++ Training',
    issuer: 'IIT Bombay',
    year: '2024',
    highlight: true,
  },
];
