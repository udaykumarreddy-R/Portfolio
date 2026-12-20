import profilePortrait from '../Assets/uday-portrait.jpg';
import heroStandingCutout from '../Assets/uday-hero-standing.png';

import certCs50 from '../Assets/1.jpg';
import certInfosys from '../Assets/2.jpg';
import certFreeCodeCamp from '../Assets/3.jpg';
import certSimplilearn from '../Assets/4.jpg';

export const PROFILE = {
  fullName: 'Ragipindi Uday Kumar Reddy',
  shortName: 'Uday Kumar Reddy',
  monogram: 'UKR',
  role: 'Full Stack Software Engineer',
  headline: 'Engineering Reliable Python Backends, REST APIs & Interactive Web Platforms.',
  subheadline:
    'Software Engineer at Atlas Tech Solutions building production booking flows, payment & OTP pipelines, MySQL data models, and certified channel-manager integrations across the full SDLC.',
  currentCompany: 'Atlas Tech Solutions',
  location: 'Hyderabad, India',
  phone: '+91 6301534168',
  email: 'udaykumarreddy291@gmail.com',
  linkedin: 'https://www.linkedin.com/in/uday-kumar-reddy-b19545387',
  github: 'https://github.com/udaykumarreddy-R',
  resumeUrl: '/Ragipindi_Uday_Kumar_Reddy_Resume.pdf',
  resumeDownloadName: 'Ragipindi_Uday_Kumar_Reddy_Resume.pdf',
  portrait: profilePortrait,
  heroCutout: heroStandingCutout,
  statusText: 'Software Engineer @ Atlas Tech Solutions · Open to Conversations',
  quickFacts: [
    {
      label: 'Current Role',
      value: 'Software Engineer',
      detail: 'Atlas Tech Solutions, Hyderabad (Dec 2025 – Present)',
    },
    {
      label: 'Core Stack',
      value: 'Python · Django · Flask · React',
      detail: 'REST APIs, MySQL relational design & responsive web UIs',
    },
    {
      label: 'Verified Milestone',
      value: 'Channex Stage 1–5 Certified',
      detail: 'End-to-end OTA channel manager API & go-live integration',
    },
    {
      label: 'Academic Foundation',
      value: 'B.Tech Computer Science',
      detail: 'Mandava Institute of Engineering College · CGPA 7.92/10',
    },
  ],
};

export const ABOUT_STORY = {
  intro:
    'I am a Full Stack Software Engineer focused on turning complex operational workflows into clean, dependable web applications — from normalized MySQL schemas and Python REST services to responsive React interfaces.',
  narrative:
    'At Atlas Tech Solutions in Hyderabad, I build and maintain production capabilities for the Atlas Homestays booking platform, connecting guest-facing discovery and checkout experiences with secure payments, OTP verification, and certified multi-stage channel manager synchronization.',
  pillars: [
    {
      id: 'backend',
      code: 'SYS // 01',
      title: 'Backend & API Engineering',
      summary:
        'Designing modular services with Python, Django, and Flask — structuring REST endpoints for reservations, authentication, OTP verification, and third-party webhooks.',
      tags: ['Python', 'Django', 'Flask', 'REST APIs'],
    },
    {
      id: 'frontend',
      code: 'SYS // 02',
      title: 'Interactive Frontend Craft',
      summary:
        'Building responsive, accessible interfaces in React.js and modern JavaScript (ES6+) that stay fast across desktop and mobile viewports.',
      tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    },
    {
      id: 'data',
      code: 'SYS // 03',
      title: 'Relational Data & Query Optimization',
      summary:
        'Modeling normalized MySQL tables, writing indexed queries, and maintaining data integrity across property listings, inventory, and transactional booking states.',
      tags: ['MySQL', 'SQL', 'PL/SQL', 'Schema Design'],
    },
    {
      id: 'sdlc',
      code: 'SYS // 04',
      title: 'Agile SDLC & Production Reliability',
      summary:
        'Collaborating through Git-driven Agile workflows with disciplined API testing (Postman, Swagger), systematic debugging, and clean-code standards.',
      tags: ['Agile SDLC', 'Git & GitHub', 'Testing & Debugging', 'Clean Code'],
    },
  ],
  workflow: [
    {
      step: '01',
      title: 'Model the Domain',
      detail: 'Map entities, state transitions, and MySQL relations before writing endpoint logic.',
    },
    {
      step: '02',
      title: 'Contract-First APIs',
      detail: 'Define predictable REST payloads, validation rules, and error handling verified in Postman & Swagger.',
    },
    {
      step: '03',
      title: 'Seamless UI Integration',
      detail: 'Connect React components to backend flows with clear loading, validation, and checkout feedback.',
    },
    {
      step: '04',
      title: 'Verify & Ship Cleanly',
      detail: 'Debug edge cases, optimize SQL queries, and ship maintainable commits in Agile sprints.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortLabel: 'Frontend',
    accent: '#D4AF37',
    description: 'Component-driven interfaces, responsive layouts, and state-managed client experiences.',
    skills: [
      {
        name: 'React.js',
        context: 'SPA architecture, hooks, dynamic filtering, cart & booking UIs',
      },
      {
        name: 'JavaScript (ES6+)',
        context: 'Asynchronous API integration, DOM orchestration & algorithmic logic',
      },
      {
        name: 'HTML5',
        context: 'Semantic document structure, accessible forms & SEO foundations',
      },
      {
        name: 'CSS3',
        context: 'Responsive grid/flexbox layouts, fluid typography & micro-interactions',
      },
      {
        name: 'Bootstrap',
        context: 'Rapid responsive layout systems & consistent component primitives',
      },
      {
        name: 'Tailwind CSS',
        context: 'Utility-first styling explored across repository UI builds',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortLabel: 'Backend',
    accent: '#C9965A',
    description: 'Server-side business logic, booking & payment pipelines, and external API integrations.',
    skills: [
      {
        name: 'Python',
        context: 'Primary backend language across production booking & CRM platforms',
      },
      {
        name: 'Django',
        context: 'ORM modeling, role-based portals, admin workflows & MVC web apps',
      },
      {
        name: 'Flask',
        context: 'Lightweight modular microservices and custom REST endpoints',
      },
      {
        name: 'REST APIs',
        context: 'JSON contract design, OTP/payment integration & Channex channel sync',
      },
      {
        name: 'FastAPI',
        context: 'Modern typed Python API services & Swagger/OpenAPI workflows',
      },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    accent: '#e2a84b',
    description: 'Foundational languages across backend engineering, web runtimes, and systems fundamentals.',
    skills: [
      {
        name: 'Python',
        context: 'Production application development, scripting & Harvard CS50P certified',
      },
      {
        name: 'JavaScript',
        context: 'Full browser runtime & freeCodeCamp Algorithms/Data Structures certified',
      },
      {
        name: 'C',
        context: 'Memory fundamentals, pointers & structured procedural problem solving',
      },
      {
        name: 'C++',
        context: 'Object-oriented programming (OOP) & algorithmic foundations',
      },
      {
        name: 'SQL',
        context: 'Relational querying, joins, views, indexing & transactional operations',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    shortLabel: 'Databases',
    accent: '#7FA36A',
    description: 'Relational schema design, query optimization, and transactional consistency.',
    skills: [
      {
        name: 'MySQL',
        context: 'Production relational store for property listings, bookings & CRM records',
      },
      {
        name: 'SQL Query Optimization',
        context: 'Indexing, normalized joins & efficient listing/availability queries',
      },
      {
        name: 'PL/SQL',
        context: 'Explicit/ref cursors, exception handling, views & multi-schema payroll logic',
      },
      {
        name: 'ER & Schema Modeling',
        context: 'Entity-relationship architecture for bookings, students & hospital records',
      },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Deployment',
    shortLabel: 'Deployment',
    accent: '#9b6a8a',
    description: 'Version control workflows, cloud hosting platforms, and Agile release pipelines.',
    skills: [
      {
        name: 'Git',
        context: 'Branching, code reviews, conflict resolution & clean commit history',
      },
      {
        name: 'GitHub',
        context: 'Repository hosting, collaboration & portfolio project management',
      },
      {
        name: 'Vercel',
        context: 'Frontend production deployments with preview environments',
      },
      {
        name: 'Netlify',
        context: 'Static & SPA web application hosting and continuous deployment',
      },
      {
        name: 'Railway',
        context: 'Cloud service & backend application deployment workflows',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Engineering Practices',
    shortLabel: 'Tools & SDLC',
    accent: '#a8323e',
    description: 'API inspection, documentation, debugging workflows, and software engineering principles.',
    skills: [
      {
        name: 'Postman',
        context: 'End-to-end REST endpoint testing, auth flows & webhook verification',
      },
      {
        name: 'Swagger / OpenAPI',
        context: 'Interactive API documentation and payload contract validation',
      },
      {
        name: 'VS Code',
        context: 'Primary development environment with Python & React debugging extensions',
      },
      {
        name: 'Agile & SDLC',
        context: 'Iterative feature delivery, sprint collaboration & documentation',
      },
      {
        name: 'Testing, Debugging & OOP',
        context: 'Systematic root-cause isolation, clean code & maintainable architecture',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'atlas-pms',
    index: '01',
    featured: true,
    vyuhaCode: 'VYUHA I // PADMA-CHAKRA',
    vyuhaSubtitle: '5-Ring Concentric Multi-Tenant & Channel Sync Formation',
    formationType: 'chakravyuha',
    domains: ['fullstack', 'frontend', 'live'],
    category: 'Production Multi-Tenant Hospitality SaaS',
    badge: 'Live Production Platform · Atlas Tech Solutions',
    title: 'Atlas PMS — Property Management & Channel Sync Portal',
    subtitle: 'Production multi-tenant hospitality portal unifying reservations, availability calendars, Channex channel provisioning, guest messaging, and daily property operations.',
    problem:
      'Hospitality operators managing multiple properties across OTAs suffer from fragmented reservation calendars, channel mapping drift, manual turnover coordination, and disconnected billing workflows.',
    role:
      'Software Engineer at Atlas Tech Solutions — developing and maintaining Python REST APIs, booking & payment pipelines, MySQL data queries, and completing all 5 stages of the Channex Channel Manager Certification through go-live.',
    technologies: ['Python', 'REST APIs', 'React.js', 'MySQL', 'Channex Channel Sync', 'Payment & Billing APIs', 'Git', 'Agile SDLC'],
    features: [
      'Centralized reservations desk, multi-property availability calendar, and daily operations tracking (arrivals, turnovers, and inventory).',
      'Certified 5-stage Channex Channel Manager integration covering API connection, room/rate mapping, real-time ARI sync, and live booking ingestion.',
      'Unified guest messaging inbox, channel provisioning & mapping-health diagnostics, and automated payment/subscription workflows.',
      'Optimized MySQL relational queries ensuring fast, race-condition-safe availability and reservation state transitions across tenants.',
    ],
    challenges:
      'Orchestrating real-time Availability, Rates, and Inventory (ARI) synchronization and webhook reservation ingestion across external OTA channels while keeping multi-tenant MySQL state consistent.',
    architecture: [
      {
        node: 'PMS Operations UI',
        detail: 'Unified calendar, reservations, messaging & turnovers portal',
      },
      {
        node: 'Tenant & Auth Gate',
        detail: 'Role-scoped multi-tenant session & permission boundary',
      },
      {
        node: 'Python REST Core',
        detail: 'Reservation lifecycle, pricing, billing & operational APIs',
      },
      {
        node: 'MySQL Multi-Tenant DB',
        detail: 'Indexed inventory, rate plans, bookings & audit state',
      },
      {
        node: 'Channex Stage 1–5 Sync',
        detail: 'Certified channel provisioning, ARI push & live booking webhooks',
      },
    ],
    github: null,
    live: 'https://app.atlaspms.in',
    productionNote: 'Live production SaaS platform engineered at Atlas Tech Solutions.',
  },
  {
    id: 'atlas-homestays',
    index: '02',
    featured: false,
    vyuhaCode: 'VYUHA II // VAJRA-BANDHA',
    vyuhaSubtitle: '4-Gate Interlocked Transactional Checkout & OTP Lock',
    formationType: 'vajra',
    domains: ['fullstack'],
    category: 'Direct Hospitality Booking Engine',
    badge: 'Production Booking Flows · Python & MySQL',
    title: 'Atlas Homestays — Direct Guest Booking Platform',
    subtitle: 'Full-stack guest reservation platform supporting property discovery, availability search, OTP-verified checkout, and online payments.',
    problem:
      'Direct homestay guests experience high checkout drop-off when property availability search is slow or identity verification and payment steps feel fragmented.',
    role:
      'Software Engineer (Backend & Full-Stack Integration) — built and integrated REST APIs connecting guest discovery and checkout UIs with OTP verification, secure online payments, and optimized MySQL queries.',
    technologies: ['Python', 'REST APIs', 'MySQL', 'OTP Verification', 'Online Payments', 'Git', 'Agile SDLC'],
    features: [
      'Property listing catalog with multi-criteria search and date-range availability validation.',
      'REST API integration connecting guest booking interfaces with backend reservation and pricing services.',
      'Streamlined guest checkout pairing OTP-based phone/identity verification with secure online payment capture.',
      'Optimized MySQL queries managing property metadata, room availability windows, and confirmed bookings.',
    ],
    challenges:
      'Preventing concurrent double-bookings during the OTP verification and payment confirmation window while keeping multi-filter search queries fast.',
    architecture: [
      {
        node: 'Guest Discovery UI',
        detail: 'Property search filters, listings & date-range selection',
      },
      {
        node: 'OTP & Payment Gate',
        detail: 'Guest OTP verification + secure online payment capture',
      },
      {
        node: 'Python REST Services',
        detail: 'Availability locking, pricing rules & booking confirmation',
      },
      {
        node: 'Optimized MySQL DB',
        detail: 'Indexed property, listing & reservation schemas',
      },
    ],
    github: null,
    live: null,
  },
  {
    id: 'student-crm',
    index: '03',
    featured: false,
    vyuhaCode: 'VYUHA III // TRI-MANDALA',
    vyuhaSubtitle: 'Tri-Sector Role Hierarchy & Relational MySQL Core',
    formationType: 'mandala',
    domains: ['fullstack'],
    category: 'Institutional ERP / CRM System',
    badge: 'Python · Django · MySQL',
    title: 'Institutional Student CRM & Academic Portal',
    subtitle: 'Role-based academic management platform centralizing student profiles, attendance analytics, grades, and parent-faculty communication.',
    problem:
      'Educational institutions relying on disconnected spreadsheets face delayed attendance reporting, administrative bottlenecks, and slow communication among teachers, administrators, and parents.',
    role:
      'Python Full Stack Developer — designed the Django MVC backend, normalized MySQL schema, HOD/Staff/Student dashboards, attendance tracking, and reporting modules.',
    technologies: ['Python', 'Django', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    features: [
      'Dedicated HOD/Admin login dashboard visualizing total students, faculty, courses, and subject distributions.',
      'Attendance monitoring, academic grade tracking, fee/event scheduling, and performance report generation.',
      'Structured communication and support-ticket workflows connecting parents, faculty, and administrators.',
    ],
    challenges:
      'Designing clean relational boundaries across multi-role access levels (HOD, Staff, Student) while aggregating course and attendance metrics efficiently.',
    architecture: [
      { node: 'Role Auth Gate', detail: 'HOD, Faculty & Student permission views' },
      { node: 'Django MVC Core', detail: 'Attendance, course, session & ticket controllers' },
      { node: 'MySQL Relational DB', detail: 'Normalized student, staff & subject schemas' },
      { node: 'Analytics Views', detail: 'Course distribution & attendance visualizations' },
    ],
    github: 'https://github.com/udaykumarreddy-R/CRM-College',
    live: null,
  },
  {
    id: 'food-delivery',
    index: '04',
    featured: false,
    vyuhaCode: 'VYUHA IV // VEGA-CHAKRA',
    vyuhaSubtitle: '12-Spoke High-Velocity Reactive Filter & Cart Engine',
    formationType: 'chakra',
    domains: ['frontend', 'live'],
    category: 'Consumer Ordering Platform',
    badge: 'Live Deployment + Source',
    title: 'Food Delivery & Restaurant Ordering App',
    subtitle: 'Responsive culinary ordering platform featuring interactive menu search, category filtering, dish details, and live cart state.',
    problem:
      'Diners browsing digital menus need instant dish filtering and responsive cart feedback without page reloads or cluttered checkout steps.',
    role:
      'Frontend Developer — engineered the component hierarchy, real-time search & category filters, cart state calculations, and responsive UI.',
    technologies: ['React.js', 'JavaScript (ES6+)', 'CSS3', 'HTML5', 'Vercel'],
    features: [
      'Instant menu browsing with keyword search and cuisine/category filters.',
      'Interactive cart state management with item quantity updates and order summary.',
      'Clean editorial food presentation optimized for mobile and desktop viewports.',
    ],
    challenges:
      'Keeping multi-filter search state and dynamic cart badge/subtotal updates synchronized smoothly across components.',
    architecture: [
      { node: 'Menu Catalog', detail: 'Categorized dishes with rich metadata' },
      { node: 'Filter & Search Engine', detail: 'Instant client-side query & tag matching' },
      { node: 'Reactive Cart Store', detail: 'Live item counts & subtotal computation' },
    ],
    github: 'https://github.com/udaykumarreddy-R/Food-Delivery-App',
    live: 'https://food-delivery-app-mu-eight.vercel.app/',
  },
];

export const EXPERIENCE = [
  {
    id: 'atlas-tech',
    current: true,
    role: 'Software Engineer',
    company: 'Atlas Tech Solutions',
    location: 'Hyderabad, India',
    period: 'Dec 2025 – Present',
    type: 'Full-Time',
    summary:
      'Engineering production backend and full-stack booking features for the Atlas Homestays platform using Python, REST APIs, and MySQL within an Agile engineering team.',
    highlights: [
      'Develop and maintain custom software features for the Atlas Homestays booking platform using Python and REST APIs.',
      'Built and integrated REST endpoints connecting guest booking frontends with payment flows and OTP-based checkout verification.',
      'Designed and optimized MySQL queries to manage property listings, availability, and reservation data reliably.',
      'Completed all 5 stages of the Channex Channel Manager Certification (API connection, mapping, ARI sync, booking handling, and go-live certification).',
      'Collaborate in Agile sprints using Git version control, systematic testing/debugging, clean code practices, and technical documentation.',
    ],
    technologies: ['Python', 'REST APIs', 'MySQL', 'Channex Integration', 'Git', 'Agile SDLC'],
  },
  {
    id: 'paritech-soft',
    current: false,
    role: 'Full Stack Developer',
    company: 'Paritech Soft Solution',
    location: 'India',
    period: 'Aug 2024 – May 2025',
    type: 'Full-Stack Role',
    summary:
      'Delivered end-to-end frontend and full-stack web applications across retail and healthcare domains using React.js, Python, Django, and relational databases.',
    highlights: [
      'Built responsive web applications including an E-Commerce platform, media streaming UI in React.js, and a Hospital Management System using React.js, Python, and Django.',
      'Integrated RESTful backend APIs with interactive client interfaces and managed relational database persistence.',
      'Focused on cross-device responsiveness, reusable UI components, and clean client-server data flow.',
    ],
    technologies: ['React.js', 'Python', 'Django', 'JavaScript', 'HTML5/CSS3', 'MySQL'],
  },
  {
    id: 'ap-govt-intern',
    current: false,
    role: 'Python Developer & Future Skill Expert (Internship)',
    company: 'Government of Andhra Pradesh',
    location: 'Andhra Pradesh, India',
    period: 'Jan 2024 – Jun 2024',
    type: 'Internship',
    summary:
      'Developed a Django & MySQL School CRM platform and rolled out digital learning workflows across government schools.',
    highlights: [
      'Engineered a School Customer Relationship Management (CRM) system using Python, Django, and MySQL to manage student profiles, attendance, grades, and parent-teacher communication.',
      'Automated academic record management, event/fee tracking, performance reporting, and support ticket workflows.',
      'Implemented digital learning tools and bilingual workshops across three government schools to strengthen core technical proficiency.',
    ],
    technologies: ['Python', 'Django', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
];

export const CHANNEX_ACHIEVEMENT = {
  title: 'Channex Channel Manager Integration Certification (Stages 1 – 5)',
  issuer: 'Channex · Completed for Atlas Homestays Production Integration',
  summary:
    'Completed all five rigorous technical certification stages validating end-to-end hospitality channel management architecture from initial API handshake to certified production go-live.',
  stages: [
    {
      stage: 'Stage 01',
      name: 'API Connection',
      detail: 'Authenticated secure API transport, environment configuration & health handshake.',
    },
    {
      stage: 'Stage 02',
      name: 'Property & Room Mapping',
      detail: 'Synchronized internal MySQL property, room-type, and rate-plan identifiers.',
    },
    {
      stage: 'Stage 03',
      name: 'ARI Synchronization',
      detail: 'Real-time Availability, Rates, and Inventory updates pushed with accurate state control.',
    },
    {
      stage: 'Stage 04',
      name: 'Booking Handling',
      detail: 'Reliable reservation ingestion, modifications, cancellations & acknowledgement payloads.',
    },
    {
      stage: 'Stage 05',
      name: 'Go-Live Certification',
      detail: 'End-to-end compliance audit passed for live production hospitality traffic.',
    },
  ],
};

export const CERTIFICATIONS = [
  {
    id: 'cs50p',
    title: "CS50's Introduction to Programming with Python",
    issuer: 'Harvard University (Cambridge, MA)',
    date: '2025',
    credentialNote: 'Completed nine problem sets and one final Python engineering project.',
    verifyUrl: 'https://cs50.harvard.edu/certificates/81adc8da-e089-4719-86eb-8a2dea5aec3a',
    image: certCs50,
  },
  {
    id: 'freecodecamp-js',
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    date: 'Oct 2024',
    credentialNote: 'Developer Certification representing ~300 hours of algorithmic coursework.',
    verifyUrl: 'https://www.freecodecamp.org/certification/udayram/javascript-algorithms-and-data-structures-v8',
    image: certFreeCodeCamp,
  },
  {
    id: 'infosys-fullstack',
    title: 'The Full Stack Web Development',
    issuer: 'Infosys Springboard',
    date: 'Dec 2023',
    credentialNote: 'Verified full-stack web engineering completion across Python, MySQL, HTML & CSS.',
    verifyUrl: null,
    image: certInfosys,
  },
  {
    id: 'simplilearn-react',
    title: 'React.js Certification (ReactJS for Beginners)',
    issuer: 'Simplilearn SkillUp',
    date: 'Aug 2025',
    credentialNote: 'Certificate Code: 8805401 · Component architecture, hooks & modern React UI.',
    verifyUrl: null,
    image: certSimplilearn,
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Mandava Institute of Engineering College',
    location: 'Andhra Pradesh, India',
    period: '2021 – 2024',
    score: 'CGPA: 7.92 / 10',
    highlights:
      'Core focus on Data Structures, Object-Oriented Programming, Relational Database Management Systems (MySQL/SQL), Computer Networks, and Full-Stack Software Engineering.',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (M.P.C — Mathematics, Physics & Chemistry)',
    institution: 'Sri Chaitanya Junior College',
    location: 'Andhra Pradesh, India',
    period: '2018 – 2020',
    score: 'CGPA: 9.5 / 10',
    highlights:
      'Strong analytical foundation in calculus, algebra, physics, and quantitative problem solving.',
  },
];
