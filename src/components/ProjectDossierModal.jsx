import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { BRAND_EASE } from '../utils/motion';

/**
 * Academic Research Note Dossier Modal (AfterQuery style)
 * Calm, editorial layout presenting a project's Context, Approach, Process, Results, and Reflections.
 */
export default function ProjectDossierModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto">
          {/* Subtle muted backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: BRAND_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          {/* Dossier Card Container */}
          <motion.article
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: BRAND_EASE }}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#f8f8f3] text-ink border border-black/15 shadow-[0_16px_50px_rgba(0,0,0,0.12)] z-10 p-6 sm:p-10 md:p-12 rounded-[4px] font-sans"
          >
            {/* Top Navigation & Ref Meta */}
            <div className="flex items-center justify-between pb-5 mb-8 border-b border-black/15 font-mono text-xs text-black/60">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 hover:text-[#2f5bb8] transition-colors cursor-pointer group"
                >
                  <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
                  <span className="uppercase tracking-widest text-[11px]">Back to Projects</span>
                </button>
                <span className="text-black/20">/</span>
                <span className="tracking-widest uppercase">{project.refId}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1 hover:text-[#2f5bb8] transition-colors cursor-pointer"
                aria-label="Close notes"
              >
                <X size={18} />
              </button>
            </div>

            {/* Document Header */}
            <header className="mb-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                {project.category}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.01em] text-black mb-4 leading-[1.12]">
                {project.title}
              </h2>

              {/* Meta Line (Role · Year · Collaborators) */}
              <div className="flex flex-wrap items-center gap-y-1 gap-x-2 text-sm font-sans text-black/60 pb-5 border-b border-black/15">
                <span>{project.role}</span>
                <span className="text-black/20">·</span>
                <span>{project.year}</span>
                <span className="text-black/20">·</span>
                <span className="italic">{project.collaborators}</span>
              </div>
            </header>

            {/* Action Links Bar */}
            <div className="flex flex-wrap items-center gap-3 mb-10 font-sans text-xs">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-black hover:opacity-85 text-white font-medium rounded-[4px] transition-opacity"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#f6f5ee] hover:bg-[#f8f8f3] text-black border border-black/15 font-medium rounded-[4px] transition-colors"
                >
                  <SiGithub size={14} />
                  <span>View Code</span>
                </a>
              )}
            </div>

            {/* Visual Preview */}
            {project.image && (
              <figure className="mb-10 p-2 sm:p-2.5 bg-[#f6f5ee] rounded-[4px] ring-1 ring-inset ring-black/15">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover rounded-[2px]"
                />
                <figcaption className="mt-2 font-mono text-[11px] text-black/50 px-1">
                  Preview // Screenshot of {project.title}.
                </figcaption>
              </figure>
            )}

            {/* Overview / Abstract Section */}
            <section className="mb-10 p-5 sm:p-6 bg-[#f6f5ee]/80 border-l-2 border-[#2f5bb8] rounded-r-[4px] text-black">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                Overview
              </h3>
              <p className="text-base sm:text-lg leading-relaxed font-sans text-black/80">
                {project.abstract}
              </p>
            </section>

            {/* Core Project Sections: Background → Approach → Implementation → Results → Learnings */}
            <div className="space-y-10 text-base leading-relaxed text-black/80 font-sans">
              {/* Context */}
              <section className="pt-6 border-t border-black/15">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                  01 // Background & Problem
                </h4>
                <h5 className="font-serif text-2xl font-normal text-black mb-3">
                  Problem Context
                </h5>
                <p className="text-black/65 leading-relaxed font-sans">
                  {project.context}
                </p>
              </section>

              {/* Approach */}
              <section className="pt-6 border-t border-black/15">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                  02 // Approach & Architecture
                </h4>
                <h5 className="font-serif text-2xl font-normal text-black mb-3">
                  Architecture & Design
                </h5>
                <p className="text-black/65 leading-relaxed font-sans">
                  {project.approach}
                </p>
              </section>

              {/* Process */}
              <section className="pt-6 border-t border-black/15">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                  03 // Implementation & Process
                </h4>
                <h5 className="font-serif text-2xl font-normal text-black mb-3">
                  Development Details
                </h5>
                <p className="text-black/65 leading-relaxed font-sans">
                  {project.process}
                </p>
              </section>

              {/* Results */}
              <section className="pt-6 border-t border-black/15">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                  04 // Results & Impact
                </h4>
                <h5 className="font-serif text-2xl font-normal text-black mb-3">
                  Outcome & Performance
                </h5>
                <p className="text-black/65 leading-relaxed font-sans">
                  {project.results}
                </p>
              </section>

              {/* Reflections */}
              <section className="pt-6 border-t border-black/15">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                  05 // Key Takeaways & Reflections
                </h4>
                <h5 className="font-serif text-2xl font-normal text-black mb-3">
                  What I Learned
                </h5>
                <p className="text-black/65 leading-relaxed font-sans">
                  {project.reflections}
                </p>
              </section>
            </div>

            {/* Technologies */}
            <div className="mt-10 pt-6 border-t border-black/15">
              <h4 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-3">
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 font-mono text-xs bg-[#f6f5ee] text-black border border-black/15 rounded-[4px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Dismiss Button */}
            <div className="mt-10 pt-6 border-t border-black/15 flex justify-between items-center">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#f6f5ee] hover:bg-[#f8f8f3] text-black border border-black/15 rounded-[4px] font-mono text-xs uppercase tracking-wider cursor-pointer"
              >
                <span>← Close Notes</span>
              </button>

              <span className="font-mono text-[11px] text-black/50">
                Lensen Degife · Computer Science Student
              </span>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
