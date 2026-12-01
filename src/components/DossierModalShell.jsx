import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft } from 'lucide-react';
import { BRAND_EASE } from '../utils/motion';
import { useModalBehavior } from '../hooks/useModalBehavior';

/**
 * Shared editorial dossier modal shell used by ProjectDossierModal and CertificateModal.
 * Handles backdrop blur, Lenis/body scroll locking, Escape dismissal, header navigation, and footer.
 */
export default function DossierModalShell({
  isOpen,
  onClose,
  titleId,
  backLabel,
  refLabel,
  closeAriaLabel,
  closeButtonLabel,
  children,
}) {
  useModalBehavior(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          {/* Subtle muted backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: BRAND_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
          />

          {/* Scrollable Dossier Container */}
          <motion.article
            data-lenis-prevent
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: BRAND_EASE }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[#f8f8f3] text-ink border border-black/15 shadow-[0_16px_50px_rgba(0,0,0,0.12)] z-10 p-6 sm:p-10 md:p-12 rounded-[4px] font-sans"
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
                  <span className="uppercase tracking-widest text-[11px]">{backLabel}</span>
                </button>
                <span className="text-black/20">/</span>
                <span className="tracking-widest uppercase text-[#2f5bb8]">{refLabel}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1 hover:text-[#2f5bb8] transition-colors cursor-pointer"
                aria-label={closeAriaLabel}
              >
                <X size={18} />
              </button>
            </div>

            {children}

            {/* Bottom Dismiss Bar */}
            <div className="mt-10 pt-6 border-t border-black/15 flex justify-between items-center">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#f6f5ee] hover:bg-[#f8f8f3] text-black border border-black/15 rounded-[4px] font-mono text-xs uppercase tracking-wider cursor-pointer"
              >
                <span>{closeButtonLabel}</span>
              </button>

              <span className="font-mono text-[11px] text-black/50">
                Lensen Degife · Full-Stack &amp; Backend Developer
              </span>
            </div>
          </motion.article>
        </div>
      )}
    </AnimatePresence>
  );
}
