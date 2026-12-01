import { useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CornerDownRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';
import profileBlurImg from '../assets/profile-motion-blur.jpg';
import { revealBlock, BRAND_EASE } from '../utils/motion';
import { useModalBehavior } from '../hooks/useModalBehavior';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/lensen-degife' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lensen-degife/' },
  { label: 'Telegram', href: 'https://t.me/CipherLens' },
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');
  const closeForm = useCallback(() => setShowForm(false), []);

  useModalBehavior(showForm, closeForm);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://formspree.io/f/xzdjvlda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 6000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="pt-10 pb-16 sm:pt-14 sm:pb-24 font-sans bg-[#f8f8f3] text-ink border-t border-black/15 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Title + Hairline + Right-Offset Intro */}
        <motion.div {...revealBlock(shouldReduceMotion)}>
          <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-3">
            07 // Contact
          </p>

          <h2 className="font-sans font-medium sm:text-6xl md:text-[4.5rem] lg:text-[5.25rem] tracking-[-0.03em] text-black leading-[0.96] uppercase pb-6 border-b border-black/15">
            GET — IN TOUCH
          </h2>
        </motion.div>

        {/* Motion-Blurred Profile Banner */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.08, duration: 0.9 })}
          className="mb-10 sm:mb-12 overflow-hidden rounded-[4px] border border-black/15 bg-ink/[0.045]"
        >
          <img
            src={profileBlurImg}
            alt="Lensen Degife editorial portrait"
            draggable={false}
            className="w-full h-auto block select-none"
          />
        </motion.div>

        {/* Structured Horizontal Rows (Reference Grid) */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 24, delay: 0.14, duration: 0.8 })}
          className="border-t border-black/15"
        >
          {/* Row 1: LET'S TALK */}
          <div className="py-6 sm:py-7 border-b border-black/15 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start">
            <div className="md:col-span-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-black font-semibold">
              <CornerDownRight size={13} className="text-[#2f5bb8] shrink-0" />
              <span>LET&apos;S TALK</span>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono text-[11px] text-black/45 mb-1.5">Say hello!</div>
              <a
                href="mailto:lensendegife@gmail.com"
                className="font-sans text-sm sm:text-base font-medium text-black hover:text-[#2f5bb8] transition-colors break-all"
              >
                lensendegife@gmail.com
              </a>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono text-[11px] text-black/45 mb-1.5">For Inquiries</div>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-1.5 font-sans text-sm sm:text-base font-medium text-black hover:text-[#2f5bb8] transition-colors cursor-pointer"
              >
                <span>Send a message</span>
                <ArrowUpRight size={14} className="text-[#2f5bb8]" />
              </button>
            </div>
          </div>

          {/* Row 2: LOCATION */}
          <div className="py-6 sm:py-7 border-b border-black/15 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start">
            <div className="md:col-span-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-black font-semibold">
              <CornerDownRight size={13} className="text-[#2f5bb8] shrink-0" />
              <span>LOCATION</span>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono text-[11px] text-black/45 mb-1.5">Address</div>
              <p className="font-sans text-sm sm:text-base font-medium text-black leading-snug">
                Addis Ababa, Ethiopia
                <br />
                <span className="text-black/60 font-normal text-sm">East Africa Time (UTC+3)</span>
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono text-[11px] text-black/45 mb-1.5">Availability</div>
              <p className="font-sans text-sm sm:text-base font-medium text-black leading-snug">
                Open to Full-Time, Part-Time &amp; Freelance
              </p>
            </div>
          </div>

          {/* Row 3: CONTACT */}
          <div className="py-6 sm:py-7 border-b border-black/15 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start">
            <div className="md:col-span-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-black font-semibold">
              <CornerDownRight size={13} className="text-[#2f5bb8] shrink-0" />
              <span>CONTACT</span>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono text-[11px] text-black/45 mb-1.5">Socials</div>
              <ul className="space-y-1.5">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-sm sm:text-base font-medium text-black hover:text-[#2f5bb8] transition-colors"
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono text-[11px] text-black/45 mb-1.5">Phone</div>
              <a
                href="tel:+251982067754"
                className="font-sans text-sm sm:text-base font-medium text-black hover:text-[#2f5bb8] transition-colors"
              >
                +251 982 067 754
              </a>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Floating Direct Message Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showForm && (
              <div
                data-lenis-prevent
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
                role="dialog"
                aria-modal="true"
                aria-labelledby="contact-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: BRAND_EASE }}
                  onClick={closeForm}
                  className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
                />

                <motion.div
                  data-lenis-prevent
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: BRAND_EASE }}
                  className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[#f8f8f3] text-ink border border-black/15 shadow-[0_20px_60px_rgba(0,0,0,0.16)] rounded-[4px] p-6 sm:p-8 font-sans"
                >
                  <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-black/15">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#2f5bb8] mb-1.5">
                        Inquiry // Direct Message
                      </p>
                      <h3
                        id="contact-modal-title"
                        className="font-serif text-2xl sm:text-3xl font-normal text-black"
                      >
                        Send a Message
                      </h3>
                      <p className="font-sans text-xs text-black/60 mt-1">
                        Fill out the form below and I will get back to you as soon as possible.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={closeForm}
                      aria-label="Close message form"
                      className="p-1.5 text-black/60 hover:text-[#2f5bb8] transition-colors cursor-pointer"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block font-mono text-xs uppercase tracking-wider text-black/60 mb-2"
                        >
                          Name <span className="text-[#2f5bb8]">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          autoFocus
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="w-full px-4 py-3 bg-[#f6f5ee] border border-black/15 rounded-[4px] text-black placeholder-black/40 focus:border-[#2f5bb8] focus:outline-none transition-colors text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block font-mono text-xs uppercase tracking-wider text-black/60 mb-2"
                        >
                          Email <span className="text-[#2f5bb8]">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          className="w-full px-4 py-3 bg-[#f6f5ee] border border-black/15 rounded-[4px] text-black placeholder-black/40 focus:border-[#2f5bb8] focus:outline-none transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-mono text-xs uppercase tracking-wider text-black/60 mb-2"
                      >
                        Message <span className="text-[#2f5bb8]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, opportunity, or say hello..."
                        className="w-full px-4 py-3 bg-[#f6f5ee] border border-black/15 rounded-[4px] text-black placeholder-black/40 focus:border-[#2f5bb8] focus:outline-none transition-colors text-sm resize-none"
                      />
                    </div>

                    <div className="pt-1 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                      <button
                        type="button"
                        onClick={closeForm}
                        className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 bg-[#f6f5ee] hover:bg-black/5 text-black border border-black/15 font-mono text-xs uppercase tracking-wider rounded-[4px] transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-black text-white font-sans text-xs uppercase tracking-wider font-medium rounded-[4px] hover:opacity-85 transition-opacity disabled:opacity-50 cursor-pointer"
                      >
                        {status === 'sending' ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <ArrowUpRight size={14} />
                          </>
                        )}
                      </button>
                    </div>

                    <AnimatePresence>
                      {status === 'success' && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="p-4 bg-[#f6f5ee] border border-[#2f5bb8] text-black rounded-[4px] font-mono text-xs flex items-center gap-2"
                        >
                          <CheckCircle2 size={16} className="text-[#2f5bb8] flex-shrink-0" />
                          <span>Thank you! Your message has been sent successfully. I will get back to you soon.</span>
                        </motion.div>
                      )}

                      {status === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="p-4 bg-red-50 border border-red-400 text-red-900 rounded-[4px] font-mono text-xs flex items-center gap-2"
                        >
                          <AlertCircle size={16} className="text-red-600 flex-shrink-0" />
                          <span>Something went wrong. Please reach out directly at lensendegife@gmail.com.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
