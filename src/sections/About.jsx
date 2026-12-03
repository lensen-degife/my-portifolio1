import { motion, useReducedMotion } from 'framer-motion';
import { Layers, Code2, FolderGit2, Award } from 'lucide-react';
import { revealBlock, staggerItem } from '../utils/motion';

const stats = [
  {
    icon: Layers,
    value: 'Full-Stack',
    label: 'Web, Mobile & Backend APIs',
    sub: 'React, Next.js, Node.js & Spring Boot',
  },
  {
    icon: Code2,
    value: '100+',
    label: 'LeetCode Problems Solved',
    sub: 'Data Structures & Algorithms',
  },
  {
    icon: FolderGit2,
    value: '9+',
    label: 'Shipped Software Projects',
    sub: 'Web Apps, Microservices & Web3',
  },
  {
    icon: Award,
    value: '5',
    label: 'Verified Certificates',
    sub: 'Dev3pack, Vision Vertex, IDEEZA, Udacity & Simplilearn',
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans bg-[#f8f8f3] text-ink border-t border-black/15 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          {...revealBlock(shouldReduceMotion)}
          className="mb-12 sm:mb-16 pb-6 border-b border-black/15"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2.5">
            02 // Background & Focus
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
            Background & Approach
          </h2>
        </motion.div>

        {/* 2-Column Editorial Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Narrative Dossier */}
          <motion.div
            {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.1, duration: 0.8 })}
            className="lg:col-span-7 space-y-6"
          >
            <div className="p-6 sm:p-9 bg-ink/[0.045] border border-black/15 rounded-[4px]">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-black mb-5">
                What I Build &amp; How I Work
              </h3>

              <div className="space-y-4 text-base leading-relaxed text-black/75 font-sans">
                <p>
                  I am <strong className="font-medium text-black">Lensen Degife</strong>, a{' '}
                  <span className="text-[#2f5bb8] font-medium">
                    full-stack and backend software developer
                  </span>{' '}
                  based in Addis Ababa, Ethiopia. I build production-ready web and mobile applications, RESTful APIs, and AI-assisted systems engineered for clarity, security, and maintainability.
                </p>

                <p>
                  My core engineering stack spans TypeScript, React, Next.js, React Native, Node.js, Express, Java, and Spring Boot—paired with PostgreSQL, Prisma ORM, MySQL, and MongoDB. Across every build, I focus on clean API contracts, schema-first validation, JWT authentication, and reliable cloud deployment.
                </p>

                <p>
                  Beyond core product engineering, I sharpen algorithmic problem-solving with 100+ LeetCode challenges, build rapid hackathon prototypes in AI agents and Solana Web3, and collaborate on open-source repositories.
                </p>
              </div>

              {/* Research Methodology Monospace Note */}
              <div className="mt-8 pt-6 border-t border-black/15 font-mono text-xs text-black/60 flex items-center justify-between">
                <span>Focus: Full-Stack & Backend Systems</span>
                <span className="text-[#2f5bb8]">Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quantitative Telemetry Cards */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  {...staggerItem(shouldReduceMotion, index, 0.12)}
                  className="p-5 sm:p-6 bg-ink/[0.045] border border-black/15 rounded-[4px] hover:bg-ink/[0.07] hover:-translate-y-0.5 transition-[transform,background-color] duration-300 ease-out"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#2f5bb8]">
                      0{index + 1}
                    </span>
                    <Icon size={16} className="text-black/50" />
                  </div>

                  <div className="text-3xl sm:text-4xl font-serif font-normal text-black mb-1">
                    {stat.value}
                  </div>

                  <div className="font-sans text-sm font-medium text-black mb-0.5">
                    {stat.label}
                  </div>

                  <div className="font-mono text-[11px] text-black/50">
                    {stat.sub}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
