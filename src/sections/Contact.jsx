import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { revealBlock } from '../utils/motion';

const contactInfo = [
  {
    code: 'EMAIL',
    icon: Mail,
    label: 'Direct Email',
    value: 'lensendegife@gmail.com',
    href: 'mailto:lensendegife@gmail.com',
  },
  {
    code: 'PHONE',
    icon: Phone,
    label: 'Phone / Call',
    value: '+251 982 067 754',
    href: 'tel:+251982067754',
  },
  {
    code: 'LOCATION',
    icon: MapPin,
    label: 'Current Location',
    value: 'Addis Ababa, Ethiopia (UTC+3)',
    href: null,
  },
];

const socialLinks = [
  {
    icon: SiGithub,
    href: 'https://github.com/lensen-degife',
    label: 'GitHub',
    handle: '@lensen-degife',
  },
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/lensen-degife/',
    label: 'LinkedIn',
    handle: 'in/lensen-degife',
  },
  {
    icon: Send,
    href: 'https://t.me/CipherLens',
    label: 'Telegram',
    handle: '@CipherLens',
  },
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');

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
      className="pt-8 pb-16 sm:pt-12 sm:pb-20 font-sans bg-[#f8f8f3] text-ink border-t border-black/15 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          {...revealBlock(shouldReduceMotion)}
          className="mb-12 sm:mb-16 pb-6 border-b border-black/15"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2.5">
            07 // Contact
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-black tracking-tight">
            Get in Touch
          </h2>
          <p className="mt-4 text-black/60 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            I am always open to discussing software engineering internships, collaborative projects, or full-stack opportunities.
          </p>
        </motion.div>

        {/* 2-Column Inquiry Grid */}
        <motion.div
          {...revealBlock(shouldReduceMotion, { y: 28, delay: 0.12, duration: 0.8 })}
          className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left Column: Form */}
          <div className="lg:col-span-7 p-6 sm:p-9 bg-[#f6f5ee]/70 border border-black/15 rounded-[4px]">
            <h3 className="font-serif text-2xl font-normal text-black mb-2">
              Send a Message
            </h3>
            <p className="font-sans text-xs text-black/60 mb-8">
              Fill out the form below and I will get back to you as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 font-sans">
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
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-[#f8f8f3] border border-black/15 rounded-[4px] text-black placeholder-black/40 focus:border-[#2f5bb8] focus:outline-none transition-colors text-sm"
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
                  className="w-full px-4 py-3 bg-[#f8f8f3] border border-black/15 rounded-[4px] text-black placeholder-black/40 focus:border-[#2f5bb8] focus:outline-none transition-colors text-sm"
                />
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
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, opportunity, or say hello..."
                  className="w-full px-4 py-3 bg-[#f8f8f3] border border-black/15 rounded-[4px] text-black placeholder-black/40 focus:border-[#2f5bb8] focus:outline-none transition-colors text-sm resize-none"
                />
              </div>

              <div className="pt-2">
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

              {/* Status Alert */}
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
          </div>

          {/* Right Column: Channels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary Channels */}
            <div className="p-6 sm:p-8 bg-[#f6f5ee]/70 border border-black/15 rounded-[4px]">
              <h4 className="font-mono text-xs uppercase tracking-widest text-black/60 mb-6">
                Contact Information
              </h4>

              <div className="space-y-6">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div key={info.label} className="pb-4 border-b border-black/15 last:border-b-0 last:pb-0">
                      <div className="font-mono text-[10px] uppercase text-[#2f5bb8] mb-1">
                        {info.code}
                      </div>
                      <div className="flex items-center gap-2 font-serif text-lg text-black">
                        <Icon size={16} className="text-black/50 flex-shrink-0" />
                        {info.href ? (
                          <a href={info.href} className="hover:text-[#2f5bb8] transition-colors underline decoration-black/20 underline-offset-4">
                            {info.value}
                          </a>
                        ) : (
                          <span>{info.value}</span>
                        )}
                      </div>
                      <p className="font-sans text-xs text-black/50 mt-0.5">
                        {info.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Channels List */}
            <div className="p-6 sm:p-8 bg-[#f6f5ee]/50 border border-black/15 rounded-[4px]">
              <h4 className="font-mono text-xs uppercase tracking-widest text-black/60 mb-4">
                Profiles & Socials
              </h4>

              <div className="space-y-3 font-sans text-xs">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-[#f8f8f3] border border-black/15 rounded-[4px] hover:border-[#2f5bb8] flex items-center justify-between group transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={16} className="text-[#2f5bb8]" />
                        <div>
                          <div className="font-medium text-black group-hover:text-[#2f5bb8] transition-colors">
                            {link.label}
                          </div>
                          <div className="font-mono text-[11px] text-black/50">
                            {link.handle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight size={13} className="text-black/40 group-hover:text-[#2f5bb8] group-hover:translate-x-0.5 transition-all" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
