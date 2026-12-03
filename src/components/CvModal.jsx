import { ArrowUpRight, Download, FileText } from 'lucide-react';
import resumePdf from '../assets/LensenDegifeCV1.pdf';
import DossierModalShell from './DossierModalShell';

/**
 * Editorial CV Viewer Modal
 * Previews the PDF resume inline and provides direct Download CV and Open in New Tab actions.
 */
export default function CvModal({ isOpen, onClose }) {
  return (
    <DossierModalShell
      isOpen={isOpen}
      onClose={onClose}
      titleId="cv-modal-title"
      backLabel="Back to Portfolio"
      refLabel="CV // PDF"
      closeAriaLabel="Close CV preview"
      closeButtonLabel="← Close CV"
    >
      <header className="mb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
          Curriculum Vitae · PDF Document
        </p>
        <h2
          id="cv-modal-title"
          className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.01em] text-black mb-3 leading-[1.12]"
        >
          Lensen Degife — CV
        </h2>
        <div className="flex flex-wrap items-center gap-y-1 gap-x-2 text-sm font-sans text-black/60 pb-5 border-b border-black/15">
          <span>Full-Stack &amp; Backend Developer</span>
          <span className="text-black/20">·</span>
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </header>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6 font-sans text-xs">
        <a
          href={resumePdf}
          download="LensenDegifeCV1.pdf"
          className="inline-flex items-center gap-2 px-4 py-2 bg-black hover:opacity-85 text-white font-medium rounded-[4px] transition-opacity"
        >
          <Download size={14} />
          <span>Download CV</span>
        </a>

        <a
          href={resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#f6f5ee] hover:bg-[#f8f8f3] text-black border border-black/15 font-medium rounded-[4px] transition-colors"
        >
          <span>Open in New Tab</span>
          <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Inline PDF Viewer */}
      <div className="p-2 sm:p-2.5 bg-[#f6f5ee] rounded-[4px] ring-1 ring-inset ring-black/15">
        <object
          data={`${resumePdf}#view=FitH`}
          type="application/pdf"
          aria-label="Lensen Degife Curriculum Vitae PDF"
          className="w-full h-[65vh] sm:h-[72vh] rounded-[2px] bg-white"
        >
          <div className="flex flex-col items-center justify-center text-center px-6 py-16 bg-[#f8f8f3] rounded-[2px]">
            <FileText size={28} className="text-[#2f5bb8] mb-3" />
            <p className="font-serif text-xl text-black mb-1">
              Inline PDF preview is unavailable on this browser
            </p>
            <p className="font-sans text-sm text-black/60 mb-6 max-w-md">
              You can download the CV directly or open it in a new browser tab.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 font-sans text-xs">
              <a
                href={resumePdf}
                download="LensenDegifeCV1.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white font-medium rounded-[4px] hover:opacity-85 transition-opacity"
              >
                <Download size={14} />
                <span>Download CV</span>
              </a>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#f6f5ee] text-black border border-black/15 font-medium rounded-[4px] hover:bg-white transition-colors"
              >
                <span>Open in New Tab</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </object>
        <p className="mt-2 font-mono text-[11px] text-black/50 px-1 flex items-center justify-between gap-2">
          <span>Document // LensenDegifeCV1.pdf</span>
          <span>PDF</span>
        </p>
      </div>
    </DossierModalShell>
  );
}
