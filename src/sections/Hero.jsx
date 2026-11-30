import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import Typed from 'typed.js';

import resumePdf from '../assets/LensenDegifeCV1.pdf';
import profileImage from '../assets/profile.jpg';
import { revealBlock } from '../utils/motion';

/**
 * Editorial Hero Section (AfterQuery style)
 * Clean, personal, and authentic voice of a 3rd-year CS student.
 */
export default function Hero() {
  const typedRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!typedRef.current) return;

    const typed = new Typed(typedRef.current, {
      strings: [
        'Backend Systems & Spring Boot',
        'Full-Stack Web Applications',
        'Relational Databases & PostgreSQL',
        'Data Structures & Algorithms',
      ],
      typeSpeed: 38,
      backSpeed: 24,
      backDelay: 2200,
      loop: true,
      showCursor: true,
      cursorChar: '▍',
    });

    return () => typed.destroy();
  }, []);

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 font-sans bg-[#f8f8f3] text-ink transition-colors duration-200"
    >
      <div className="max-w-4xl mx-auto w-full text-center flex flex-col items-center">
        {/* Subtle Eyebrow */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 28, duration: 0.8 })}
          className="mb-4 font-sans text-xs sm:text-sm text-black/60 tracking-normal"
        >
          <span>Lensen Degife · BSc in Computer Science · AAU</span>
        </motion.div>

        {/* Profile Avatar Badge */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.08, duration: 0.9, scale: 0.96 })}
          className="mb-6 flex justify-center"
        >
          <div className="inline-flex flex-col items-center p-1.5 bg-[#f6f5ee] rounded-[4px] ring-1 ring-inset ring-black/15">
            <div className="w-20 h-20 mt-3 sm:w-24 sm:h-24 mx-auto overflow-hidden rounded-[2px] bg-black/5">
              <img
                src={profileImage}
                alt="Lensen Degife"
                className="w-full h-full object-cover object-[50%_10%] transition-transform duration-300 ease-out hover:scale-105"
              />
            </div>
            <p className="mt-1.5 text-center font-mono text-[9px] uppercase tracking-wider text-black/50">
              Addis Ababa, Ethiopia
            </p>
          </div>
        </motion.div>

        {/* Large Serif Headline (AfterQuery [data-reveal] 50px / 2s ease-brand) */}
        <motion.h1
          {...revealBlock(shouldReduceMotion, { y: 50, duration: 2 })}
          className="font-serif text-black tracking-[-0.01em] text-balance text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.08] mb-5 max-w-3xl"
        >
          Building reliable backend services, full-stack web applications, and practical software systems.
        </motion.h1>

        {/* Specialization Bar */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 20, delay: 0.12, duration: 0.9 })}
          className="font-mono text-xs sm:text-sm text-[#2f5bb8] mb-5 tracking-wide h-6 flex items-center justify-center"
        >
          <span ref={typedRef} />
        </motion.div>

        {/* Short Personal Editorial Paragraph (0.15s delay like AfterQuery hero subtitle) */}
        <motion.p
          {...revealBlock(shouldReduceMotion, { y: 50, delay: 0.15, duration: 2 })}
          className="font-sans text-base sm:text-lg leading-[1.5] text-black/60 max-w-[58ch] mb-8"
        >
          I am a 3rd-year Computer Science student at Addis Ababa University. I focus on developing clean RESTful APIs, scalable backend systems, responsive web interfaces, and solving algorithmic problems.
        </motion.p>

        {/* Details Strip */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.2, duration: 0.8 })}
          className="w-full max-w-2xl mb-8 p-3.5 sm:p-4 bg-[#f6f5ee]/80 border border-black/15 rounded-[4px] font-mono text-xs text-left"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-black/70">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2f5bb8]" />
              <span className="uppercase text-[10px] tracking-wider text-black/40">UNIVERSITY:</span>
              <span className="text-black font-medium">Addis Ababa University</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2f5bb8]" />
              <span className="uppercase text-[10px] tracking-wider text-black/40">DEGREE:</span>
              <span className="text-black font-medium">3rd Year B.Sc. in CS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2f5bb8]" />
              <span className="uppercase text-[10px] tracking-wider text-black/40">FOCUS:</span>
              <span className="text-black font-medium">Backend & Full-Stack</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2f5bb8]" />
              <span className="uppercase text-[10px] tracking-wider text-black/40">STATUS:</span>
              <span className="text-black font-medium">Open to Full/Part time | Freelance</span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons & Social Links */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.26, duration: 0.8 })}
          className="flex flex-wrap items-center justify-center gap-3 font-sans text-xs sm:text-sm"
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
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f6f5ee] hover:bg-[#f8f8f3] text-black border border-black/15 font-medium rounded-[4px] active:scale-[0.96] transition-[scale,background-color,color] duration-150 ease-out"
          >
            <Mail size={14} />
            <span>Get in Touch</span>
          </a>

          {/* Social Links */}
          <div className="flex items-center gap-2 ml-1">
            <a
              href="https://github.com/lensen-degife"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#f6f5ee] hover:bg-[#f8f8f3] text-black border border-black/15 rounded-[4px] active:scale-[0.96] transition-[scale,background-color,color] duration-150 ease-out"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <SiGithub size={15} />
            </a>

            <a
              href="https://www.linkedin.com/in/lensen-degife/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#f6f5ee] hover:bg-[#f8f8f3] text-black border border-black/15 rounded-[4px] active:scale-[0.96] transition-[scale,background-color,color] duration-150 ease-out"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <FaLinkedin size={15} />
            </a>
          </div>
        </motion.div>

        {/* Scroll Cue */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 16, delay: 0.32, duration: 0.8 })}
          className="mt-12 sm:mt-16"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-black/50 hover:text-[#2f5bb8] transition-colors"
          >
            <span>Explore All Projects</span>
            <ArrowDown size={12} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
