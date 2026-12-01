import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Mail } from 'lucide-react';

import resumePdf from '../assets/LensenDegifeCV1.pdf';
import HeroHalftoneCanvas from '../components/HeroHalftoneCanvas';
import { revealBlock } from '../utils/motion';

/**
 * Editorial Hero Section (AfterQuery Data-Partnerships style)
 * Left-aligned single-screen introduction with status indicator and halftone logos on the right.
 */
export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[100svh] pt-24 sm:pt-28 min-[900px]:pt-32 pb-36 sm:pb-40 min-[900px]:pb-20 px-4 sm:px-6 lg:px-8 font-sans bg-[#f8f8f3] text-ink overflow-hidden transition-colors duration-200"
    >
      {/* AfterQuery Data-Partnerships Style Halftone Canvas & Gradient Band */}
      <HeroHalftoneCanvas />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="max-w-2xl text-left flex flex-col items-start">
          {/* Subtle Eyebrow */}
          <motion.div
            {...revealBlock(shouldReduceMotion, { y: 28, duration: 0.8 })}
            className="mb-4 font-sans text-sm sm:text-base font-medium text-black/80 tracking-normal"
          >
            <span>Lensen Degife · Full-Stack &amp; Backend Developer</span>
          </motion.div>

          {/* Large Serif Headline */}
          <motion.h3
            {...revealBlock(shouldReduceMotion, { y: 50, duration: 2 })}
            className="font-serif font-medium text-black/80 text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.08] mb-3"
          >
            Backend Services | Full-Stack Web Applications | Software Systems
          </motion.h3>

          {/* Description (justified, crisp contrast over softened background) */}
          <motion.p
            {...revealBlock(shouldReduceMotion, { y: 50, delay: 0.15, duration: 2 })}
            className="font-sans text-lg sm:text-xl font-medium leading-[1.55] text-black/75 text-justify max-w-[54ch] mb-7"
          >
            I build full-stack web and mobile applications, RESTful APIs, and AI-powered Web3 systems using React, Next.js, Node.js, TypeScript, Spring Boot, and PostgreSQL—focused on clean architecture, secure validation, and reliable cloud deployment.
          </motion.p>

          {/* Status Strip Only */}
          <motion.div
            {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.2, duration: 0.8 })}
            className="w-fit mb-8 px-4 py-2.5 bg-ink/[0.045] backdrop-blur-[2px] border border-black/15 rounded-[4px] font-mono text-xs sm:text-sm"
          >
            <div className="flex items-center gap-2.5 text-black/85">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2f5bb8] shrink-0" />
              <span className="uppercase text-[11px] tracking-wider font-semibold text-black/60">STATUS:</span>
              <span className="text-black font-semibold">Open to Full-Time, Part-Time &amp; Freelance</span>
            </div>
          </motion.div>

          {/* Action Buttons & Social Links */}
          <motion.div
            {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.26, duration: 0.8 })}
            className="flex flex-wrap items-center justify-start gap-3 font-sans text-xs sm:text-sm"
          >
            <a
              href={resumePdf}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white font-medium rounded-[4px] hover:opacity-85 active:scale-[0.96] transition-[scale,background-color,color,opacity] duration-150 ease-out"
            >
              <Download size={14} />
              <span>Resume [PDF]</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink/[0.045] hover:bg-ink/[0.08] backdrop-blur-[2px] text-black border border-black/15 font-medium rounded-[4px] active:scale-[0.96] transition-[scale,background-color,color] duration-150 ease-out"
            >
              <Mail size={14} />
              <span>Get in Touch</span>
            </a>

          </motion.div>

          {/* Scroll Cue */}
          <motion.div
            {...revealBlock(shouldReduceMotion, { y: 16, delay: 0.32, duration: 0.8 })}
            className="mt-8 sm:mt-10 min-[900px]:mt-12 flex justify-start"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-black/65 hover:text-[#2f5bb8] transition-colors"
            >
              <span>Explore All Projects</span>
              <ArrowDown size={12} className="animate-bounce" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
