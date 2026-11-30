import { motion, useReducedMotion } from 'framer-motion';
import { Trophy, GitBranch, Award, ArrowUpRight } from 'lucide-react';
import udacityCert from '../assets/udacity.certificate.pdf';
import simplilearnCert from '../assets/simplilearnCertificate.pdf';
import { revealBlock, staggerItem } from '../utils/motion';

const achievements = [
  {
    refId: '01',
    icon: Trophy,
    title: '100+ Algorithmic Challenges Solved',
    subtitle: 'LeetCode Problem Solving',
    description:
      'Continuous practice across data structures, algorithms, dynamic programming, and graph problems on LeetCode to build strong analytical and problem-solving skills.',
  },
  {
    refId: '02',
    icon: GitBranch,
    title: 'Open Source Code Contributions',
    subtitle: 'GitHub Collaboration',
    description:
      'Active contributions and collaboration on public developer codebases, practicing clean code, pull requests, and Git version control.',
  },
];

const certificates = [
  {
    refId: 'CERT // 01',
    title: 'Udacity Nanodegree / Certification',
    issuer: 'Udacity',
    year: '2024',
    file: udacityCert,
  },
  {
    refId: 'CERT // 02',
    title: 'Simplilearn Professional Certificate',
    issuer: 'Simplilearn',
    year: '2024',
    file: simplilearnCert,
  },
  {
    refId: 'CERT // 03',
    title: 'SQL & Relational Database Design',
    issuer: 'Online Professional Academy',
    year: '2024',
    file: simplilearnCert,
  },
];

export default function Achievements() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans bg-[#f8f8f3] text-ink border-t border-black/15 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...revealBlock(shouldReduceMotion)}
          className="mb-12 sm:mb-16 pb-6 border-b border-black/15"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2.5">
            06 // Honors & Certifications
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
            Honors & Certifications
          </h2>
          <p className="mt-4 text-black/60 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Problem-solving milestones and verified online certificates in software engineering.
          </p>
        </motion.div>

        {/* Milestones */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                {...staggerItem(shouldReduceMotion, idx, 0.14)}
                className="p-6 sm:p-8 bg-[#f6f5ee]/70 border border-black/15 rounded-[4px] hover:-translate-y-0.5 transition-transform duration-300 ease-out"
              >
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/15">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#2f5bb8]">
                    {item.refId}
                  </span>
                  <Icon size={16} className="text-black/50" />
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-normal text-black mb-1">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-[#2f5bb8] mb-3">
                  {item.subtitle}
                </p>
                <p className="font-sans text-sm sm:text-base text-black/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Verified Certificates Index */}
        <div className="pt-8 border-t border-black/15">
          <div className="flex items-center gap-2 mb-6">
            <Award size={16} className="text-[#2f5bb8]" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-black/60">
              Certificates & Course Completions
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.title}
                {...staggerItem(shouldReduceMotion, idx, 0.12)}
                className="p-5 sm:p-6 bg-[#f6f5ee]/50 border border-black/15 rounded-[4px] flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-300 ease-out"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-black/50 mb-2">
                    <span className="text-[#2f5bb8]">{cert.refId}</span>
                    <span>{cert.year}</span>
                  </div>

                  <h4 className="font-serif text-lg font-normal text-black mb-1">
                    {cert.title}
                  </h4>
                  <p className="font-sans text-xs text-black/50 mb-4">
                    Issued by {cert.issuer}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/15">
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#2f5bb8] hover:underline"
                  >
                    <span>View Certificate [PDF]</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
