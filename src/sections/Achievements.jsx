import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Trophy, GitBranch, Award } from 'lucide-react';
import { certificates } from '../data/certificatesData';
import CertificateModal from '../components/CertificateModal';
import { revealBlock, staggerItem } from '../utils/motion';

const achievements = [
  {
    refId: '01',
    icon: Trophy,
    title: '100+ Algorithmic Challenges Solved',
    subtitle: 'LeetCode Problem Solving',
    description:
      'Solved 100+ algorithmic challenges across data structures, dynamic programming, and graph theory on LeetCode to sharpen backend and systems problem-solving.',
  },
  {
    refId: '02',
    icon: GitBranch,
    title: 'Open Source Code Contributions',
    subtitle: 'GitHub Collaboration',
    description:
      'Active contributions to public developer repositories—shipping clean pull requests, resolving issues, and collaborating with Git version control.',
  },
];

export default function Achievements() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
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
            Problem-solving milestones, hackathon recognition, and verified certificates in software engineering.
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
                className="p-6 sm:p-8 bg-ink/[0.045] border border-black/15 rounded-[4px] hover:-translate-y-0.5 transition-transform duration-300 ease-out"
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

        {/* Verified Certificates Index (Structured like Projects) */}
        <div className="pt-8 border-t border-black/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-2">
              <Award size={16} className="text-[#2f5bb8]" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-black/60">
                Certificates & Course Completions
              </h3>
            </div>
            <div className="font-mono text-xs text-black/50 tracking-wider uppercase">
              [ {String(certificates.length).padStart(2, '0')} Certificates ]
            </div>
          </div>

          <div className="border-b border-black/15">
            {certificates.map((cert) => (
              <motion.div
                key={cert.id}
                {...staggerItem(shouldReduceMotion, 0)}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedCertificate(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCertificate(cert);
                  }
                }}
                className="group grid grid-cols-1 sm:grid-cols-[auto_1fr] items-start gap-5 sm:gap-6 py-6 border-t border-black/15 transition-transform duration-300 ease-out hover:-translate-y-0.5 cursor-pointer md:grid-cols-[auto_1fr_auto]"
              >
                {/* Certificate Image Thumbnail */}
                <div className="w-full sm:w-[200px] md:w-[224px] lg:w-[248px] shrink-0">
                  <div className="aspect-[16/11] w-full overflow-hidden rounded-[4px] border border-black/15 bg-ink/[0.045] p-1.5">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      draggable={false}
                      className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02] select-none"
                    />
                  </div>
                </div>

                {/* Middle Content */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8]">
                    <span>Certificate {cert.refId}</span>
                    {cert.highlight && (
                      <span className="px-1.5 py-0.5 rounded-[2px] bg-black/5 text-black/70 text-[10px]">
                        {cert.highlight}
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif text-xl sm:text-2xl font-normal text-black tracking-[-0.01em] text-balance leading-[1.18] transition-opacity duration-150 group-hover:opacity-70">
                    {cert.title}
                  </h4>

                  {/* Issuer / Date / Type */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-sm leading-none text-black/60">
                    <span>{cert.issuer}</span>
                    <span className="hidden text-black/20 md:inline">·</span>
                    <time className="w-full font-medium text-black/40 md:w-auto">{cert.date}</time>
                    <span className="hidden text-black/20 md:inline">·</span>
                    <span className="italic text-black/50">{cert.type}</span>
                  </div>

                  {/* Description */}
                  <p className="mt-2.5 font-sans text-sm leading-relaxed text-black/65 line-clamp-2 max-w-2xl">
                    {cert.shortDescription}
                  </p>
                </div>

                {/* Right Column: "View details ↗" (no download link) */}
                <div className="flex items-center gap-3 mt-1 w-fit font-sans text-sm sm:col-start-2 sm:row-start-2 sm:mt-2 md:col-start-3 md:row-start-1 md:mt-0 md:self-start md:pt-1">
                  <span className="inline-flex items-center gap-1 text-black/80 transition-colors duration-150 group-hover:text-[#2f5bb8] font-medium">
                    <span>View details</span>
                    <span className="transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
