/**
 * Project Data (Engineering Dossier Style)
 * Focused on shipped full-stack web, mobile, backend, and AI/Web3 systems.
 */

import ghostproofPreview from '../assets/projectsPreview/GhostProof/ghostproof-preview.png';
import ghostproofDashboard from '../assets/projectsPreview/GhostProof/s.png';
import ghostproofEscrows from '../assets/projectsPreview/GhostProof/l.png';
import ghostproofDefense from '../assets/projectsPreview/GhostProof/n.png';
import ghostproofPersistence from '../assets/projectsPreview/GhostProof/o.png';

import taskManagementPreview from '../assets/projectsPreview/TaskAndProject/task-management-preview.png';
import taskManagementDashboard from '../assets/projectsPreview/TaskAndProject/Screenshot from 2026-11-27 19-51-00.png';

import studySupportPreview from '../assets/projectsPreview/StudySupportAi/study-support-preview.png';
import studySupportDashboard from '../assets/projectsPreview/StudySupportAi/Screenshot from 2026-12-01 12-52-56.png';
import studySupportQuizzes from '../assets/projectsPreview/StudySupportAi/Screenshot from 2026-11-27 19-57-01.png';
import studySupportPlans from '../assets/projectsPreview/StudySupportAi/Screenshot from 2026-12-01 12-53-07.png';

import stockflowPreview from '../assets/stockflow-preview.png';

export const projects = [
  {
    id: 'ghostproof-solana',
    refId: '01',
    title: 'GhostProof',
    category: 'AI-Referee Escrow · Solana Devnet',
    role: 'Full-Stack & Web3 Developer',
    year: '2026',
    collaborators: 'Independent Project',
    shortDescription:
      'AI-referee freelance escrow on Solana Devnet with two-step 50/50 persistence release, 5-layer anti-injection defense, and spoken ElevenLabs verdicts.',
    abstract:
      'A fail-closed freelance escrow platform on Solana Devnet that verifies live deliverables through a 5-layer prompt-injection-resistant AI referee, speaks audit verdicts via ElevenLabs, and releases funds in two 50/50 tranches.',
    context:
      'Traditional freelance escrow relies on slow human mediation or naive single-shot checks that fail when deliverables are altered, cloaked, or taken offline right after payout.',
    approach:
      'Designed a two-step 50/50 atomic SOL escrow workflow on Solana Devnet using Pollar for wallet and social onboarding, Firecrawl for live deliverable inspection and SHA-256 content fingerprinting, quarantined Gemini evaluation, and Supabase persistence.',
    process:
      'Implemented a 5-layer anti-injection guard to flag hidden CSS concealment, HTML comments, zero-width Unicode tags, and Base64 directives, paired with ElevenLabs spoken audit verdicts and SPL Memo v2 on-chain attestations.',
    results:
      'Deployed live on Vercel against Solana Devnet with ~0.4s slot finality, split tranche settlement, and automated persistence re-checks.',
    reflections:
      'Gained practical experience hardening AI evaluation pipelines against untrusted web content and anchoring off-chain audit proofs on Solana.',
    tech: ['Next.js', 'Solana Devnet', 'Pollar', 'Firecrawl', 'Gemini AI', 'ElevenLabs', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/lensen-degife/ghostproof',
    live: 'https://ghostproof-solana.vercel.app/',
    embeddable: false,
    highlight: 'Live on Solana Devnet',
    image: ghostproofPreview,
    images: [
      {
        src: ghostproofPreview,
        alt: 'GhostProof landing page',
        caption: 'Landing page & Solana Devnet escrow overview',
      },
      {
        src: ghostproofDashboard,
        alt: 'GhostProof dashboard metrics',
        caption: 'Dashboard // Escrow vault metrics & bounty volume',
      },
      {
        src: ghostproofEscrows,
        alt: 'GhostProof Solana escrows view',
        caption: 'Escrows // Active Solana Devnet bounty vaults',
      },
      {
        src: ghostproofDefense,
        alt: 'GhostProof 5-layer prompt-injection defense matrix',
        caption: 'Submit Work // 5-Layer Prompt-Injection Defense Matrix',
      },
      {
        src: ghostproofPersistence,
        alt: 'GhostProof persistence monitor',
        caption: 'Persistence Monitor // Content fingerprinting & tranche checks',
      },
    ],
  },
  {
    id: 'task-and-project-management',
    refId: '02',
    title: 'Task & Project Management System',
    category: 'Full-Stack Web App · REST API',
    role: 'Full-Stack Developer',
    year: '2026',
    collaborators: 'Personal Project',
    shortDescription:
      'Full-stack task and project platform with a Vercel web client, Render REST API, Neon PostgreSQL, JWT auth, role-based permissions, and Zod validation.',
    abstract:
      'A full-stack task and project management platform featuring a React web client deployed on Vercel, a Node.js/TypeScript/Express REST API hosted on Render, and a Neon PostgreSQL database managed with Prisma ORM.',
    context:
      'Coordinating multi-step software projects requires structured team membership, role-based access control, reliable task filtering and pagination, and task-level collaboration.',
    approach:
      'Built a React and Tailwind CSS frontend paired with a TypeScript/Express REST API and Prisma ORM on Neon PostgreSQL, enforcing JWT authentication and role-based permissions.',
    process:
      'Implemented team membership, task assignment, filtering, pagination, and comments alongside Zod request validation, rate limiting, health checks, and centralized error handling. Tested authentication, CRUD, and authorization flows with Insomnia.',
    results:
      'Deployed the web client live on Vercel, the REST API on Render, and PostgreSQL persistence on Neon with verified end-to-end API testing.',
    reflections:
      'Strengthened my skills in production API hardening, schema-first validation with Zod, Prisma modeling, and diagnosing cross-layer issues across client, API, and database layers.',
    tech: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Zod', 'React', 'Tailwind CSS', 'Vercel', 'Render', 'Neon'],
    github: 'https://github.com/lensen-degife/Task_and_Project_Managment_api',
    live: 'https://task-and-project-managment.vercel.app/',
    embeddable: false,
    highlight: 'Live Deployment',
    image: taskManagementPreview,
    images: [
      {
        src: taskManagementPreview,
        alt: 'PlanWithMe login screen',
        caption: 'Authentication // PlanWithMe workspace sign-in',
      },
      {
        src: taskManagementDashboard,
        alt: 'PlanWithMe project dashboard',
        caption: 'Workspace // Project overview & recent projects',
      },
    ],
  },
  {
    id: 'ai-study-support-agent',
    refId: '03',
    title: 'Study-Support AI Agent',
    category: 'Full-Stack Web App · AI Tutoring',
    role: 'Full-Stack Developer',
    year: '2025',
    collaborators: 'Personal Project',
    shortDescription:
      'AI tutoring platform with syllabus-grounded answers, diagnostic assessments, mastery analytics, rate-limited grading services, and exam-integrity tracking.',
    abstract:
      'An AI tutoring platform built with React, Node.js, Express, and Neon PostgreSQL delivering syllabus-grounded answers, diagnostic assessments, mastery analytics, and exam-integrity monitoring.',
    context:
      'Independent technical study requires syllabus-aligned explanations, reliable diagnostic evaluation, and safeguards against unmonitored assessment tampering.',
    approach:
      'Built a React frontend connected to Node.js/Express grading and rate-limiting services backed by Neon PostgreSQL, pairing structured AI tutoring prompts with deterministic assessment scoring.',
    process:
      'Implemented syllabus-grounded Q&A, diagnostic quizzes, mastery analytics, API rate limiting, and an exam-integrity mode featuring tab-switch tracking and audit scoring.',
    results:
      'Deployed live on Vercel with real-time tutoring feedback, diagnostic scoring, and audit-logged exam sessions.',
    reflections:
      'Deepened my experience designing rate-limited Express services, tracking assessment integrity signals, and structuring AI prompts around syllabus constraints.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL (Neon)', 'Tailwind CSS', 'Gemini AI API'],
    github: 'https://github.com/lensen-degife/study-support-ai',
    live: 'https://study-support-ai-ivory.vercel.app/',
    embeddable: false,
    highlight: 'Featured Project',
    image: studySupportPreview,
    images: [
      {
        src: studySupportPreview,
        alt: 'Study Platform welcome screen',
        caption: 'Welcome // CS101 Python Tutor overview',
      },
      {
        src: studySupportDashboard,
        alt: 'Study Platform performance dashboard',
        caption: 'Dashboard // Quiz performance & score progression',
      },
      {
        src: studySupportQuizzes,
        alt: 'Study Platform practice quizzes',
        caption: 'Quizzes // Module diagnostic assessments',
      },
      {
        src: studySupportPlans,
        alt: 'Study Platform saved study plans',
        caption: 'Study Plans // Personalized activity tracking',
      },
    ],
  },
  {
    id: 'stockflow-lite',
    refId: '04',
    title: 'StockFlow Lite',
    category: 'Full-Stack Inventory System',
    role: 'Full-Stack Developer',
    year: '2024',
    collaborators: 'Personal Project',
    shortDescription:
      'Full-stack inventory app with a responsive React/Tailwind UI, REST APIs, PostgreSQL persistence, user authentication, and low-stock alerts.',
    abstract:
      'An inventory management web application built with React, Tailwind CSS, Node.js, Express, and PostgreSQL featuring user authentication, product cataloging, supplier orders, and low-stock alerts.',
    context:
      'Small businesses and local shops often manage stock using messy spreadsheets, leading to errors, misplaced inventory, and delayed supplier reorders.',
    approach:
      'Designed a normalized PostgreSQL database to manage inventory transactions cleanly, with an Express/Node.js REST API handling user authentication, stock adjustments, and low-stock alerts.',
    process:
      'Built authenticated REST API routes for product CRUD operations, stock logs, and supplier management, paired with a responsive React/Tailwind dashboard featuring instant search and category filtering.',
    results:
      'Deployed live on Vercel with fast query responses, protected user sessions, and clean transaction handling.',
    reflections:
      'Deepened my understanding of relational database constraints, indexing for search performance, and keeping client-side state in sync with database updates.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/lensen-degife/stockflow-frontend',
    live: 'https://stockflowlite.vercel.app/',
    embeddable: false,
    highlight: 'Live Deployment',
    image: stockflowPreview,
    images: [
      {
        src: stockflowPreview,
        alt: 'StockFlow Lite preview',
        caption: 'Preview // StockFlow Lite inventory system',
      },
    ],
  },
  {
    id: 'hydrolink',
    refId: '05',
    title: 'HydroLink',
    category: 'Mobile App (React Native)',
    role: 'Mobile & Backend Developer',
    year: '2024',
    collaborators: 'Collaborative Project',
    shortDescription:
      'React Native mobile app for water payments, schedules, and problem reporting with a Node.js/TypeScript backend and Telebirr/CBE payment integration.',
    abstract:
      'A full-stack mobile application built with React Native, Node.js, and TypeScript for municipal water payments, delivery schedules, and leak problem reporting with Telebirr and CBE payment integration.',
    context:
      'Residents need a unified mobile channel to manage water utility payments, track supply schedules, and report distribution leaks with accurate location details.',
    approach:
      'Built a React Native mobile app connected to a Node.js/TypeScript backend supporting water bill payments via Telebirr and CBE, schedule lookups, and location-tagged problem reporting.',
    process:
      'Integrated device location services, camera image uploads, schedule views, and payment workflow integrations with Telebirr and CBE alongside a backend incident dispatch API.',
    results:
      'Built an end-to-end Android application demonstrating real-time incident submissions, utility scheduling, and local mobile payment integration.',
    reflections:
      'Gained valuable hands-on experience handling mobile permissions, TypeScript backend workflows, and integrating regional digital payment providers.',
    tech: ['React Native', 'Node.js', 'TypeScript', 'Expo', 'Express', 'PostgreSQL'],
    github: 'https://github.com/lensen-degife/hydrolink',
    live: null,
    embeddable: true,
    highlight: 'Featured Project',
    image: null,
  },
  {
    id: 'product-service-api',
    refId: '06',
    title: 'Product Service API',
    category: 'Backend Microservice (Java)',
    role: 'Backend Developer',
    year: '2024',
    collaborators: 'Independent Backend Project',
    shortDescription:
      'RESTful catalog microservice built in Java with Spring Boot, PostgreSQL, and Swagger documentation.',
    abstract:
      'A backend catalog service engineered in Java with Spring Boot, featuring REST endpoints, validation, PostgreSQL persistence, and Docker containerization.',
    context:
      'Designed to implement clean, maintainable backend microservice patterns for managing product catalog data with strict validation and reliable persistence.',
    approach:
      'Used Spring Boot with Spring Data JPA and layered architecture (Controllers, Services, Repositories, DTOs) to enforce clean separation of concerns.',
    process:
      'Wrote REST endpoints for product management, added request validation annotations, configured database connection pooling with PostgreSQL, and documented endpoints with Swagger UI.',
    results:
      'Packaged the service in Docker, ensuring consistent local setup and straightforward container deployment.',
    reflections:
      'Helped me appreciate the structure and safety of enterprise Java, especially Spring Boot’s dependency injection and automated validation tools.',
    tech: ['Spring Boot', 'Java', 'PostgreSQL', 'Docker', 'Swagger'],
    github: 'https://github.com/lensen-degife',
    live: null,
    embeddable: true,
    highlight: 'Backend Service',
    image: null,
  },
  {
    id: 'makalla-ai-assistant',
    refId: '07',
    title: 'Makalla AI Assistant',
    category: 'Full-Stack Web App',
    role: 'Full-Stack Developer',
    year: '2024',
    collaborators: 'Personal Project',
    shortDescription:
      'Conversational assistant application with dialogue persistence, query handling, and modern UI.',
    abstract:
      'A full-stack conversational web application built with a Spring Boot backend and React frontend to handle multi-turn chats with message history.',
    context:
      'Engineered a conversational assistant interface that persists multi-turn dialogue history on the server and renders structured responses with code formatting.',
    approach:
      'Connected a Spring Boot REST API and PostgreSQL for conversation persistence with a React/TypeScript interface for responsive chat interactions.',
    process:
      'Implemented session tracking, conversation history retrieval, and a clean chat interface with code block formatting and copy buttons.',
    results:
      'Created a functional assistant interface that reliably saves and resumes multi-turn chat sessions.',
    reflections:
      'Gained practical experience designing conversational schemas and managing asynchronous chat state in React.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'TypeScript', 'React'],
    github: 'https://github.com/lensen-degife/makalla-ai-assistant',
    live: null,
    embeddable: true,
    highlight: null,
    image: null,
  },
  {
    id: 'joblisting-web-app',
    refId: '08',
    title: 'JobListing Web Application',
    category: 'Full-Stack Portal',
    role: 'Full-Stack Developer',
    year: '2024',
    collaborators: 'Personal Project',
    shortDescription:
      'Job board platform with category filtering, resume submission forms, and admin management.',
    abstract:
      'An interactive job portal allowing users to search and filter job postings, submit applications, and manage listings through an admin view.',
    context:
      'Built a dual-view full-stack portal supporting public job discovery, candidate applications, and administrative listing management.',
    approach:
      'Used Spring Boot and MongoDB to store flexible job posting data, paired with a fast Vite/React frontend.',
    process:
      'Implemented search and category filtering, application submission handling, and administrative controls to post, update, and remove listings.',
    results:
      'Built a responsive, easy-to-navigate web portal with instant client-side filtering.',
    reflections:
      'Learned how to work with document databases in Spring Boot and organize forms with proper client and server-side validation.',
    tech: ['React', 'Spring Boot', 'MongoDB', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/lensen-degife/joblisting-frontend',
    live: null,
    embeddable: true,
    highlight: null,
    image: null,
  },
  {
    id: 'fullstack-ecommerce',
    refId: '09',
    title: 'Full Stack E-Commerce',
    category: 'E-Commerce Storefront',
    role: 'Full-Stack Developer',
    year: '2023–2024',
    collaborators: 'Personal Project',
    shortDescription:
      'Online storefront with product browsing, responsive shopping cart, and mock checkout flow.',
    abstract:
      'A responsive e-commerce web application featuring product browsing, cart management with local storage, and a checkout sequence.',
    context:
      'Built a responsive storefront featuring modular React cart state management, client-side persistence, and a complete checkout sequence.',
    approach:
      'Structured a modular React frontend using context for cart state, backed by a Node.js/Express catalog API.',
    process:
      'Implemented product detail views, quantity selectors, cart badge counts, and localStorage synchronization so carts persist across page reloads.',
    results:
      'Created a fast, mobile-friendly storefront with smooth user interactions.',
    reflections:
      'Gave me a strong foundation in React state management, defensive input handling, and responsive CSS layout techniques.',
    tech: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS'],
    github: 'https://github.com/lensen-degife/ecommerce-frontend',
    live: null,
    embeddable: true,
    highlight: null,
    image: null,
  },
];
