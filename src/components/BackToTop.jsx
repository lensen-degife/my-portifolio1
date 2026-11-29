import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== 'undefined' && window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 0.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={scrollToTop}
          whileHover={shouldReduceMotion ? false : { y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 p-2.5 sm:p-3 rounded-sm bg-[#f6f5ee] hover:bg-[#f8f8f3] text-ink border border-black/15 shadow-xs transition-colors duration-200 cursor-pointer font-mono text-xs flex items-center gap-1.5"
          aria-label="Back to top"
          title="Return to top"
        >
          <ArrowUp size={14} className="text-[#2f5bb8]" />
          <span className="hidden sm:inline uppercase tracking-widest text-[10px]">Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
