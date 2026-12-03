import { ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import DossierModalShell from './DossierModalShell';
import ProjectPreviewCarousel from './ProjectPreviewCarousel';

const PROJECT_SECTIONS = [
  { key: 'context', code: '01 // Background & Problem', heading: 'Problem Context' },
  { key: 'approach', code: '02 // Approach & Architecture', heading: 'Architecture & Design' },
  { key: 'process', code: '03 // Implementation & Process', heading: 'Development Details' },
  { key: 'results', code: '04 // Results & Impact', heading: 'Outcome & Performance' },
  { key: 'reflections', code: '05 // Key Takeaways & Reflections', heading: 'What I Learned' },
];

/**
 * Editorial Project Dossier Modal
 * Presents a project's Context, Approach, Process, Results, and Reflections.
 */
export default function ProjectDossierModal({ project, isOpen, onClose }) {
  return (
    <DossierModalShell
      isOpen={Boolean(isOpen && project)}
      onClose={onClose}
      titleId="project-modal-title"
      backLabel="Back to Projects"
      refLabel={project?.refId || ''}
      closeAriaLabel="Close notes"
      closeButtonLabel="← Close Notes"
    >
      {project && (
        <>
          {/* Document Header */}
          <header className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
              {project.category}
            </p>
            <h2
              id="project-modal-title"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.01em] text-black mb-4 leading-[1.12]"
            >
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
          {(project.images?.length > 0 || project.image) && (
            <figure className="mb-10 p-2 sm:p-2.5 bg-[#f6f5ee] rounded-[4px] ring-1 ring-inset ring-black/15">
              <ProjectPreviewCarousel
                key={project.id}
                images={
                  project.images?.length
                    ? project.images
                    : [{ src: project.image, alt: project.title }]
                }
                title={project.title}
                aspectClass="aspect-[16/10]"
                compact={false}
                showCaption
              />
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

          {/* Core Project Sections */}
          <div className="space-y-10 text-base leading-relaxed text-black/80 font-sans">
            {PROJECT_SECTIONS.map((sec) => (
              <section key={sec.key} className="pt-6 border-t border-black/15">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                  {sec.code}
                </h4>
                <h5 className="font-serif text-2xl font-normal text-black mb-3">{sec.heading}</h5>
                <p className="text-black/65 leading-relaxed font-sans">{project[sec.key]}</p>
              </section>
            ))}
          </div>

          {/* Technologies */}
          <div className="mt-10 pt-6 border-t border-black/15">
            <h4 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-3">
              Technologies &amp; Tools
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
        </>
      )}
    </DossierModalShell>
  );
}
