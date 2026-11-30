import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Code2, FolderGit2, Award } from 'lucide-react';
import { revealBlock, staggerItem } from '../utils/motion';

const stats = [
  {
    icon: GraduationCap,
    value: '3rd Year',
    label: 'CS @ Addis Ababa University',
    sub: 'Academics & Systems',
  },
  {
    icon: Code2,
    value: '100+',
    label: 'LeetCode Problems Solved',
    sub: 'Data Structures & Algorithms',
  },
  {
    icon: FolderGit2,
    value: '5+',
    label: 'Full Stack Projects',
    sub: 'Web, Mobile & Backend',
  },
  {
    icon: Award,
    value: '3+',
    label: 'Certificates Earned',
    sub: 'Udacity, Simplilearn & More',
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
            <div className="p-6 sm:p-9 bg-[#f6f5ee]/70 border border-black/15 rounded-[4px]">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-black mb-5">
                How I Work & Learn
              </h3>

              <div className="space-y-4 text-base leading-relaxed text-black/70 font-sans">
                <p>
                  I am <strong className="font-medium text-black">Lensen Degife</strong>, a full-stack developer and a{' '}
                  <span className="text-[#2f5bb8] font-medium">
                    3rd-year Computer Science student at Addis Ababa University
                  </span>
                  . I enjoy building practical software that solves real problems with clean, scalable, and maintainable code.
                </p>

                <p>
                  My work spans web and mobile applications, RESTful APIs, and database design. Whether developing responsive user interfaces in React or building backend services with Node.js and Spring Boot, I pay close attention to structure, usability, and performance.
                </p>

                <p>
                  Outside of university coursework, I continuously practice data structures and algorithms on LeetCode, explore modern developer tools, and collaborate on open-source projects.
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
                  className="p-5 sm:p-6 bg-[#f6f5ee]/60 border border-black/15 rounded-[4px] hover:bg-[#f6f5ee] hover:-translate-y-0.5 transition-[transform,background-color] duration-300 ease-out"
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
