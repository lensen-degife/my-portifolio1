/**
 * Certificates Data (Editorial Dossier Structure matching projectsData.js)
 * Each certificate is stored as an image asset and opens a detailed dossier modal without download links.
 */

import dev3packCertImg from '../assets/certificates/dev3pack-hackathon-certificate-5n28gtzwok1i.png';
import ideezaCertImg from '../assets/certificates/Screenshot from 2026-10-28 14-33-56.png';
import visionxisCertImg from '../assets/certificates/visionxis-certificate.png';
import udacityCertImg from '../assets/certificates/udacity-certificate.png';
import simplilearnCertImg from '../assets/certificates/simplilearn-certificate.png';

export const certificates = [
  {
    id: 'dev3pack-global-hackathon',
    refId: '01',
    type: 'Certificate of Participation',
    title: 'Dev3pack Global Hackathon',
    issuer: 'Dev3pack',
    date: 'October 2026',
    year: '2026',
    recipient: 'Lensen Degife',
    highlight: 'Built GhostProof',
    shortDescription:
      'Built GhostProof, a Next.js AI-refereed escrow app on Solana for automated bounty and milestone payouts with prompt-injection defense and spoken verdicts.',
    abstract:
      'Built GhostProof, a Next.js AI-refereed escrow app on Solana for automated bounty and milestone payouts. Integrated Pollar social wallet auth, QuickNode RPC for live Devnet vault metrics, and Solana Explorer Memo verification for transparent on-chain proof. Engineered an AI auditor with two-step persistence rules and prompt-injection defense (blocking CSS exploits) to verify deliverables before unlocking funds, paired with ElevenLabs spoken verdicts and multilingual UI support. Built as a hackathon project showcasing full-stack Web3 and AI security architecture.',
    sections: [
      {
        code: '01 // Project Context & Architecture',
        heading: 'Automated AI-Refereed Escrow on Solana',
        body: 'Designed and shipped GhostProof in Next.js during the Dev3pack Global Hackathon to automate freelance bounty and milestone payouts on Solana. Integrated Pollar social wallet authentication for accessible Web3 onboarding, QuickNode RPC for real-time Devnet vault metrics, and Solana Explorer Memo verification so every audit decision leaves transparent on-chain proof.',
      },
      {
        code: '02 // AI Security & Deliverable Verification',
        heading: 'Persistence Rules, Injection Defense & Spoken Verdicts',
        body: 'Engineered an AI auditor governed by two-step persistence rules and prompt-injection defense (blocking CSS concealment exploits and adversarial markup) to verify deliverables before unlocking escrow funds, paired with ElevenLabs spoken audit verdicts and multilingual UI support.',
      },
    ],
    topics: [
      'Next.js',
      'Solana Devnet',
      'Pollar Social Wallet Auth',
      'QuickNode RPC',
      'Solana Explorer Memo',
      'AI Auditor',
      'Prompt-Injection Defense',
      'ElevenLabs',
      'Multilingual UI',
    ],
    image: dev3packCertImg,
  },
  {
    id: 'vision-vertex-ishub-hackathon',
    refId: '02',
    type: 'Certificate of Participation',
    title: 'Vision Vertex × ISHUB AI Agent Hackathon 2026',
    issuer: 'Vision Vertex Solutions × ISHUB · Addis Ababa University',
    date: 'October 26, 2026',
    year: '2026',
    recipient: 'Lensen Degife',
    signatories:
      'Abiy Wondimu (Technical Lead) & Dr. Michael Melese (Head, School of Information Science)',
    highlight: 'AI Agent Hackathon',
    shortDescription:
      'Awarded for actively participating in the Vision Vertex × ISHUB AI Agent Hackathon 2026 at Addis Ababa University, handling deployment and API integration.',
    abstract:
      'Recognizes active participation in the Vision Vertex × ISHUB AI Agent Hackathon 2026 hosted in partnership with Vision Vertex Solutions, ISHUB, and the School of Information Science at Addis Ababa University.',
    sections: [
      {
        code: '01 // Hackathon Scope',
        heading: 'Rapid AI Agent Prototyping',
        body: 'Collaborated under hackathon sprint constraints to build and ship an AI agent solution, focusing on backend API integration and production deployment.',
      },
      {
        code: '02 // Recognition & Signatories',
        heading: 'Institutional Endorsement',
        body: 'Issued on October 26, 2026 and signed by Abiy Wondimu (Technical Lead, Vision Vertex Solutions) and Dr. Michael Melese (Head, School of Information Science, Addis Ababa University).',
      },
    ],
    topics: ['AI Agents', 'API Integration', 'Deployment', 'Hackathon Sprint'],
    image: visionxisCertImg,
  },
  {
    id: 'ishub-ideeza-hackathon',
    refId: '03',
    type: 'Certificate of Achievement · 1st Place',
    title: 'ISHub × IDEEZA 4-Hour Hackathon',
    issuer: 'IDEEZA × ISHUB · Addis Ababa University',
    date: 'October 26, 2026',
    year: '2026',
    recipient: 'Lensen Degife',
    signatories: 'Natnael Alemayehu (IDEEZA)',
    highlight: '1st Place Winner',
    shortDescription:
      'Won 1st place at the ISHub × IDEEZA 4-Hour Hackathon at Addis Ababa University for rapid hardware generation and prototyping.',
    abstract:
      'Certificate of Achievement awarded for winning 1st place at the ISHub × IDEEZA 4-Hour Hackathon held on October 26, 2026 at Addis Ababa University, contributing to hardware generation and prototyping for a pediatric vein-detection concept designed for hospital care.',
    sections: [
      {
        code: '01 // Hackathon Challenge',
        heading: 'Rapid 4-Hour Prototyping Sprint',
        body: 'Collaborated under an intensive 4-hour sprint at Addis Ababa University to design and prototype a pediatric vein-detection hardware concept tailored for hospital care.',
      },
      {
        code: '02 // Recognition & Signatory',
        heading: '1st Place Award',
        body: 'Awarded 1st place on October 26, 2026 at Addis Ababa University and signed by Natnael Alemayehu (IDEEZA).',
      },
    ],
    topics: ['1st Place', 'Hardware Generation', 'Prototyping', 'Healthcare Concept', 'Hackathon Sprint'],
    image: ideezaCertImg,
  },
  {
    id: 'udacity-programming-fundamentals',
    refId: '04',
    type: 'Verified Certificate of Nanodegree Program Completion',
    title: 'Programming Fundamentals',
    issuer: 'Udacity · Five Million Ethiopian Coders',
    date: 'July 11, 2025',
    year: '2025',
    recipient: 'Lensen Degife',
    credentialId: '244a656e-571f-11f0-b967-f73ca1c93e0f',
    signatories: 'Kai Roemmelt (CEO, Udacity)',
    highlight: 'Nanodegree Completion',
    shortDescription:
      'Verified completion of the Udacity Programming Fundamentals Nanodegree program under the Five Million Ethiopian Coders initiative.',
    abstract:
      'Verified Certificate of Nanodegree Program Completion awarded by Udacity (Part of Accenture) under the Five Million Ethiopian Coders initiative, confirming completion of foundational programming and web development coursework.',
    sections: [
      {
        code: '01 // Curriculum Scope',
        heading: 'Core Programming & Web Foundations',
        body: 'Completed structured coursework covering programming logic, web fundamentals, debugging workflows, and problem-solving practices.',
      },
      {
        code: '02 // Verification',
        heading: 'Udacity Credential Record',
        body: 'Awarded on July 11, 2025 and signed by Kai Roemmelt (CEO, Udacity) with confirmation reference 244a656e-571f-11f0-b967-f73ca1c93e0f.',
      },
    ],
    topics: ['Programming Fundamentals', 'Web Foundations', 'Problem Solving'],
    image: udacityCertImg,
  },
  {
    id: 'simplilearn-intro-cpp',
    refId: '05',
    type: 'Certificate of Completion',
    title: 'Introduction to C++',
    issuer: 'Simplilearn SkillUP',
    date: 'June 2, 2025',
    year: '2025',
    recipient: 'Lensen Degife',
    credentialId: 'Certificate code: 8421356',
    signatories: 'Krishna Kumar (CEO, Simplilearn)',
    highlight: 'Course Completion',
    shortDescription:
      'Completed the Simplilearn SkillUP Introduction to C++ online course covering C++ syntax, control flow, functions, and object-oriented basics.',
    abstract:
      'Certificate of Completion awarded by Simplilearn SkillUP for successfully completing the Introduction to C++ online course.',
    sections: [
      {
        code: '01 // Course Focus',
        heading: 'C++ Syntax & Structured Programming',
        body: 'Covered foundational C++ syntax, data types, control structures, functions, and introductory object-oriented programming principles.',
      },
      {
        code: '02 // Verification',
        heading: 'Simplilearn Record',
        body: 'Issued on June 2, 2025 with certificate code 8421356, signed by Krishna Kumar (CEO, Simplilearn).',
      },
    ],
    topics: ['C++', 'Object-Oriented Basics', 'Core Syntax'],
    image: simplilearnCertImg,
  },
];
