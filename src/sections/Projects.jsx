import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { projects } from '../data/projectsData';
import ProjectDossierModal from '../components/ProjectDossierModal';
import LiveProjectPreview from '../components/LiveProjectPreview';
import { revealBlock, staggerItem, BRAND_EASE } from '../utils/motion';

const liveProjects = projects.filter((project) => Boolean(project.live));
const nonLiveProjects = projects.filter((project) => !project.live);

/**
 * Projects Section (Clean, Quiet, Editorial Style)
 * Muted square thumbnail + Title + Role/Collaborators/Date + Short description + "Read notes ↗"
 * Displays live-preview projects initially, with a toggle link to show additional projects.
 */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects = showAllProjects
    ? [...liveProjects, ...nonLiveProjects]
    : liveProjects;

  return (
    <section id="projects" className="pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans bg-[#f8f8f3] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...revealBlock(shouldReduceMotion)}
          className="mb-12 sm:mb-16 pb-6 border-b border-black/15"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2.5">
                01 // Selected Work
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
                Projects
              </h2>
            </div>
            <div className="font-mono text-xs text-black/50 tracking-wider uppercase">
              [ {String(visibleProjects.length).padStart(2, '0')} Projects ]
            </div>
          </div>
          <p className="mt-4 text-black/60 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Full-stack web applications, backend microservices, mobile apps, and AI-powered Web3 systems built with React, Next.js, Node.js, Spring Boot, and PostgreSQL.
          </p>
        </motion.div>

        {/* Clean AfterQuery-Style Vertical Project List */}
        <div className="border-b border-black/15">
          {visibleProjects.map((project, index) => {
            const motionProps = project.live
              ? staggerItem(shouldReduceMotion, 0)
              : {
                  initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min(index - liveProjects.length, 4) * 0.06,
                    ease: BRAND_EASE,
                  },
                };

            return (
            <motion.div
              key={project.id}
              {...motionProps}
              onClick={() => setSelectedProject(project)}
              className="group grid grid-cols-1 sm:grid-cols-[auto_1fr] items-start gap-5 sm:gap-6 py-6 border-t border-black/15 transition-transform duration-300 ease-out hover:-translate-y-0.5 cursor-pointer md:grid-cols-[auto_1fr_auto]"
            >
              {/* Thumbnail / Live Preview */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full sm:w-[200px] md:w-[224px] lg:w-[248px] shrink-0 cursor-default"
              >
                <LiveProjectPreview
                  liveUrl={project.live}
                  fallbackImage={project.image}
                  fallbackImages={project.images}
                  title={project.title}
                  embeddable={project.embeddable ?? true}
                  fallbackLabel={project.refId || `0${index + 1}`}
                  autoPlayDelay={index * 650}
                />
              </div>

              {/* Middle Content */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8]">
                  <span>Project {project.refId}</span>
                  {project.highlight && (
                    <span className="px-1.5 py-0.5 rounded-[2px] bg-black/5 text-black/70 text-[10px]">
                      {project.highlight}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-normal text-black tracking-[-0.01em] text-balance leading-[1.18] transition-opacity duration-150 group-hover:opacity-70">
                  {project.title}
                </h3>

                {/* Role / Year / Collaborators */}
                <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-sm leading-none text-black/60">
                  <span>{project.role}</span>
                  <span className="hidden text-black/20 md:inline">·</span>
                  <time className="w-full font-medium text-black/40 md:w-auto">{project.year}</time>
                  <span className="hidden text-black/20 md:inline">·</span>
                  <span className="italic text-black/50">{project.collaborators}</span>
                </div>

                {/* Description */}
                <p className="mt-2.5 font-sans text-sm leading-relaxed text-black/65 line-clamp-2 max-w-2xl">
                  {project.shortDescription}
                </p>
              </div>

              {/* Right Column: "Read notes ↗" & Direct Links */}
              <div className="flex items-center gap-3 mt-1 w-fit font-sans text-sm sm:col-start-2 sm:row-start-2 sm:mt-2 md:col-start-3 md:row-start-1 md:mt-0 md:self-start md:pt-1">
                <span className="inline-flex items-center gap-1 text-black/80 transition-colors duration-150 group-hover:text-[#2f5bb8] font-medium">
                  <span>Read notes</span>
                  <span className="transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </span>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1 text-black/40 hover:text-black transition-colors"
                    title="View GitHub Repository"
                  >
                    <SiGithub size={14} />
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1 text-black/40 hover:text-black transition-colors"
                    title="Open Live Preview"
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
            );
          })}
        </div>

        {nonLiveProjects.length > 0 && (
          <div className="mt-8 flex justify-center sm:justify-start">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              aria-expanded={showAllProjects}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-black/80 hover:text-[#2f5bb8] border-b border-black/25 hover:border-[#2f5bb8] pb-1 transition-colors cursor-pointer"
            >
              <span>
                {showAllProjects
                  ? 'Show fewer projects'
                  : `Show more projects (${nonLiveProjects.length})`}
              </span>
              {showAllProjects ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        )}
      </div>

      {/* Project Notes Modal */}
      <ProjectDossierModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
