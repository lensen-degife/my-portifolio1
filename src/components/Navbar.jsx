import { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import resumePdf from '../assets/LensenDegifeCV1.pdf';
import { setSectionFavicon } from '../utils/favicons';

const navLinks = [
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#timeline' },
  { name: 'GitHub', href: '#github' },
  { name: 'Honors', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash.replace('#', '') || 'hero' : 'hero'
  );
  const shouldReduceMotion = useReducedMotion();
  const lastScrollY = useRef(0);
  const ignoreScrollUntilRef = useRef(0);
  const navBarRef = useRef(null);

  // Auto-hide navbar on scroll down, show on scroll up (AfterQuery style)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      if (Date.now() < ignoreScrollUntilRef.current) {
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY <= 40) {
        setIsVisible(true);
        setActiveSection('hero');
      } else {
        const delta = currentScrollY - lastScrollY.current;
        // Scrolling DOWN -> smoothly hide navbar
        if (delta > 4 && currentScrollY > 70) {
          setIsVisible(false);
          setIsOpen(false);
        }
        // Scrolling UP -> reveal navbar smoothly
        else if (delta < -3) {
          setIsVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const jumpToSection = useCallback((href, { updateHistory = true } = {}) => {
    const targetId = href.replace('#', '') || 'hero';
    setActiveSection(targetId);
    setSectionFavicon(targetId);
    setIsVisible(true);
    ignoreScrollUntilRef.current = Date.now() + 150;

    if (updateHistory && typeof window !== 'undefined' && window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }

    const target = document.querySelector(href);
    if (target) {
      const navHeight = navBarRef.current?.offsetHeight || 64;
      const targetPosition =
        targetId === 'hero'
          ? 0
          : Math.max(0, target.getBoundingClientRect().top + window.scrollY - navHeight);

      if (typeof window !== 'undefined' && window.__lenis) {
        // Pass a numeric position so Lenis doesn't double-apply html scroll-padding-top
        window.__lenis.scrollTo(targetPosition, { immediate: true });
      } else {
        window.scrollTo({
          top: targetPosition,
          behavior: 'instant',
        });
      }
      lastScrollY.current = window.scrollY;
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash || '#hero';
      jumpToSection(hash, { updateHistory: false });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [jumpToSection]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    jumpToSection(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.23,0.98,0.56,1)] ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrolled
          ? 'bg-[#f8f8f3]/95 backdrop-blur-md border-b border-black/15 shadow-[0_2px_12px_rgba(0,0,0,0.03)]'
          : 'bg-[#f8f8f3]/80 backdrop-blur-sm border-b border-black/10'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={navBarRef} className="h-16 flex items-center justify-between">
          {/* Desktop Navigation Links (AfterQuery underline sweep) */}
          <nav className="hidden lg:flex items-center gap-7 font-sans text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`group relative inline-block py-1 transition-colors duration-150 ${
                    isActive
                      ? 'text-black font-semibold'
                      : 'text-black/70 hover:text-black'
                  }`}
                >
                  <span>{link.name}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-black/90 transition-transform duration-300 ease-[cubic-bezier(0.23,0.98,0.56,1)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Action: Download CV Button (AfterQuery pill press) */}
          <div className="flex items-center gap-3 ml-auto">
            <a
              href={resumePdf}
              download
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/90 hover:bg-black text-white font-sans text-xs font-medium tracking-wide transition-[scale,background-color,color,opacity] duration-150 ease-out active:scale-[0.96] shadow-xs cursor-pointer"
            >
              <span>Download CV</span>
              <ArrowUpRight size={13} />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full text-black border border-black/15 bg-[#f6f5ee] hover:bg-[#f8f8f3] cursor-pointer transition-colors"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#f8f8f3] border-b border-black/15 px-6 py-6 font-sans text-sm"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`flex items-center justify-between py-2 border-b border-black/10 transition-colors ${
                      isActive
                        ? 'text-black font-semibold'
                        : 'text-black/60 hover:text-black'
                    }`}
                  >
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
