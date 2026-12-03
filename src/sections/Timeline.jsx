import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, Code2, GraduationCap, Terminal } from 'lucide-react';
import { revealBlock, staggerItem } from '../utils/motion';

const entryGroups = [
  {
    heading: 'Work Experience & Training',
    items: [
      {
        refCode: '01 // INTERNSHIP',
        icon: Briefcase,
        title: 'Full Stack Developer Intern',
        organization: 'Vision Vertex Solutions',
        badge: '3+ Months · Present',
        description:
          'Building full-stack web features across frontend interfaces, backend services, and REST API layers using Node.js, modern databases, and cloud deployment workflows.',
        tags: ['Node.js', 'REST APIs', 'Full-Stack', 'Deployment'],
      },
      {
        refCode: '02 // BOOTCAMP',
        icon: Terminal,
        title: 'Backend Participant',
        organization: 'ISHUB Summer Camp (Summer IS Bootcamp)',
        badge: 'Bootcamp',
        description:
          'Built and shipped a functional REST API with Node.js and Git during the backend engineering track of the ISHUB Summer Camp.',
        tags: ['Node.js', 'REST API', 'Backend Engineering', 'Git'],
      },
    ],
  },
  {
    heading: 'Hackathons',
    items: [
      {
        refCode: '03 // HACKATHON',
        icon: Code2,
        title: 'Vision Vertex × ISHUB AI Agent Hackathon',
        organization: 'Vision Vertex × ISHUB',
        badge: 'Hackathon',
        description:
          'Engineered API integration and cloud deployment for an AI agent solution under rapid hackathon sprint constraints.',
        tags: ['Deployment', 'API Integration', 'Team Collaboration'],
      },
      {
        refCode: '04 // HACKATHON',
        icon: Code2,
        title: 'ISHub × IDEEZA 4-Hour Hackathon',
        organization: 'IDEEZA × ISHUB · Addis Ababa University',
        badge: '1st Place · Hackathon',
        description:
          'Won 1st place contributing to hardware generation and prototyping for a pediatric vein-detection concept designed for hospital care.',
        tags: ['1st Place', 'Hardware Generation', 'Healthcare Concept', 'Prototyping'],
      },
      {
        refCode: '05 // HACKATHON',
        icon: Code2,
        title: 'Dev3pack Global Hackathon',
        organization: 'Dev3pack · Solana Ecosystem',
        badge: 'Hackathon',
        description:
          'Built GhostProof, a Next.js AI-refereed escrow app on Solana Devnet with Pollar social wallet auth, QuickNode RPC vault metrics, prompt-injection defense, and ElevenLabs spoken verdicts.',
        tags: ['Solana', 'Web3', 'Next.js', 'AI Security'],
      },
    ],
  },
];

const educationItems = [
  {
    refCode: '06 // EDUCATION',
    degree: 'B.Sc. in Computer Science',
    institution: 'Addis Ababa University',
    location: 'Addis Ababa, Ethiopia',
    period: '2024 – 2028',
    description:
      'Pursuing a Bachelor of Science in Computer Science at Addis Ababa University, applying core foundations in data structures, algorithms, operating systems, relational databases, and software architecture to full-stack and backend engineering.',
    modules: [
      'Data Structures & Algorithms',
      'Database Management Systems (RDBMS)',
      'Operating Systems & Networking',
      'Software Architecture & Clean Code',
      'Object-Oriented Design & Java',
    ],
  },
];

export default function Timeline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="timeline"
      className="pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans bg-[#f8f8f3] text-ink border-t border-black/15 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...revealBlock(shouldReduceMotion)}
          className="mb-12 sm:mb-16 pb-6 border-b border-black/15"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2.5">
            04 // Experience & Education
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
            Experience & Education
          </h2>
          <p className="mt-4 text-black/60 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Full-stack internship experience, backend engineering training, hackathon builds, and computer science foundations.
          </p>
        </motion.div>

        {/* Work Experience, Training & Hackathons */}
        {entryGroups.map((group) => (
          <div key={group.heading} className="mb-10">
            <h3 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-4">
              {group.heading}
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {group.items.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={`${item.organization}-${item.title}`}
                    {...staggerItem(shouldReduceMotion, idx, 0.14)}
                    className="p-6 sm:p-8 bg-ink/[0.045] border border-black/15 rounded-[4px] flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-300 ease-out"
                  >
                    <div>
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/15 gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8]">
                          {item.refCode}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-black px-2 py-0.5 bg-[#f8f8f3] border border-black/15 rounded-[4px]">
                          <Icon size={11} className="text-[#2f5bb8]" />
                          <span>{item.badge}</span>
                        </span>
                      </div>

                      <h4 className="font-serif text-xl sm:text-2xl font-normal text-black">
                        {item.title}
                      </h4>
                      <p className="font-sans text-sm text-[#2f5bb8] font-medium mt-0.5 mb-4">
                        {item.organization}
                      </p>
                      <p className="text-sm sm:text-base leading-relaxed text-black/70 font-sans mb-6">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 font-mono text-xs bg-[#f8f8f3] text-black border border-black/15 rounded-[4px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Education */}
        <div>
          <h3 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-4">
            Education
          </h3>
          <div className="space-y-8">
            {educationItems.map((item) => (
              <motion.div
                key={item.degree}
                {...revealBlock(shouldReduceMotion, { y: 28, duration: 0.8 })}
                className="p-6 sm:p-9 bg-ink/[0.045] border border-black/15 rounded-[4px]"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 mb-6 border-b border-black/15 gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8] mb-1">
                      <GraduationCap size={12} />
                      <span>{item.refCode}</span>
                    </span>
                    <h4 className="font-serif text-2xl sm:text-3xl font-normal text-black">
                      {item.degree}
                    </h4>
                    <p className="font-sans text-sm text-black/60 mt-0.5">
                      {item.institution} · <span className="italic">{item.location}</span>
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-black px-2.5 py-1 bg-[#f8f8f3] border border-black/15 rounded-[4px]">
                    <Calendar size={12} className="text-[#2f5bb8]" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <p className="text-base sm:text-lg leading-relaxed text-black/70 font-sans font-normal mb-8">
                  {item.description}
                </p>

                <div>
                  <h5 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-3">
                    Relevant Coursework
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {item.modules.map((mod) => (
                      <span
                        key={mod}
                        className="px-2.5 py-1 font-mono text-xs bg-[#f8f8f3] text-black border border-black/15 rounded-[4px]"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
