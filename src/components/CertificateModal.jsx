import { Award, Calendar, Building2, UserCheck, Hash } from 'lucide-react';
import DossierModalShell from './DossierModalShell';

/**
 * Certificate Detail Modal
 * Displays the certificate image alongside overview, detailed sections, metadata, and focus areas.
 * Intentionally omits any download or external file link.
 */
export default function CertificateModal({ certificate, isOpen, onClose }) {
  return (
    <DossierModalShell
      isOpen={Boolean(isOpen && certificate)}
      onClose={onClose}
      titleId="certificate-modal-title"
      backLabel="Back to Certificates"
      refLabel={certificate ? `CERT ${certificate.refId}` : ''}
      closeAriaLabel="Close certificate details"
      closeButtonLabel="← Close Details"
    >
      {certificate && (
        <>
          {/* Header */}
          <header className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
              {certificate.type}
            </p>
            <h2
              id="certificate-modal-title"
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.01em] text-black mb-4 leading-[1.12]"
            >
              {certificate.title}
            </h2>

            <div className="flex flex-wrap items-center gap-y-1 gap-x-2 text-sm font-sans text-black/60 pb-5 border-b border-black/15">
              <span>{certificate.issuer}</span>
              <span className="text-black/20">·</span>
              <span>{certificate.date}</span>
              <span className="text-black/20">·</span>
              <span className="italic">Issued to {certificate.recipient}</span>
            </div>
          </header>

          {/* Certificate Image */}
          <figure className="mb-10 p-2 sm:p-3 bg-[#f6f5ee] rounded-[4px] ring-1 ring-inset ring-black/15">
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate issued to ${certificate.recipient}`}
              draggable={false}
              className="w-full max-h-[65vh] object-contain rounded-[2px] select-none mx-auto"
            />
            <figcaption className="mt-2.5 font-mono text-[11px] text-black/50 px-1 flex items-center justify-between gap-2">
              <span>Certificate // {certificate.title}</span>
              <span>{certificate.year}</span>
            </figcaption>
          </figure>

          {/* Overview */}
          <section className="mb-10 p-5 sm:p-6 bg-[#f6f5ee]/80 border-l-2 border-[#2f5bb8] rounded-r-[4px]">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
              Overview
            </h3>
            <p className="text-base sm:text-lg leading-relaxed font-sans text-black/80">
              {certificate.abstract}
            </p>
          </section>

          {/* Numbered Editorial Sections */}
          {certificate.sections?.length > 0 && (
            <div className="space-y-10 text-base leading-relaxed text-black/80 font-sans mb-10">
              {certificate.sections.map((section) => (
                <section key={section.code} className="pt-6 border-t border-black/15">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#2f5bb8] mb-2">
                    {section.code}
                  </h4>
                  <h5 className="font-serif text-2xl font-normal text-black mb-3">
                    {section.heading}
                  </h5>
                  <p className="text-black/65 leading-relaxed font-sans">{section.body}</p>
                </section>
              ))}
            </div>
          )}

          {/* Credential Metadata Grid */}
          <section className="pt-6 border-t border-black/15">
            <h3 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-4">
              Credential Details
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#f6f5ee]/60 border border-black/15 rounded-[4px]">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8] mb-1">
                  <Building2 size={12} />
                  <span>Issuing Organization</span>
                </div>
                <p className="font-sans text-sm text-black font-medium">{certificate.issuer}</p>
              </div>

              <div className="p-4 bg-[#f6f5ee]/60 border border-black/15 rounded-[4px]">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8] mb-1">
                  <Calendar size={12} />
                  <span>Date Issued</span>
                </div>
                <p className="font-sans text-sm text-black font-medium">{certificate.date}</p>
              </div>

              <div className="p-4 bg-[#f6f5ee]/60 border border-black/15 rounded-[4px]">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8] mb-1">
                  <UserCheck size={12} />
                  <span>Recipient</span>
                </div>
                <p className="font-sans text-sm text-black font-medium">{certificate.recipient}</p>
              </div>

              {certificate.credentialId && (
                <div className="p-4 bg-[#f6f5ee]/60 border border-black/15 rounded-[4px]">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8] mb-1">
                    <Hash size={12} />
                    <span>Credential Reference</span>
                  </div>
                  <p className="font-mono text-xs text-black/80 break-all">
                    {certificate.credentialId}
                  </p>
                </div>
              )}

              {certificate.signatories && (
                <div
                  className={`${
                    certificate.credentialId ? 'sm:col-span-2' : ''
                  } p-4 bg-[#f6f5ee]/60 border border-black/15 rounded-[4px]`}
                >
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2f5bb8] mb-1">
                    <Award size={12} />
                    <span>Signatories</span>
                  </div>
                  <p className="font-sans text-sm text-black font-medium">
                    {certificate.signatories}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Topics / Technologies */}
          {certificate.topics?.length > 0 && (
            <div className="mt-10 pt-6 border-t border-black/15">
              <h4 className="font-mono text-xs uppercase tracking-widest text-black/50 mb-3">
                Technologies &amp; Focus Areas
              </h4>
              <div className="flex flex-wrap gap-2">
                {certificate.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-1 font-mono text-xs bg-[#f6f5ee] text-black border border-black/15 rounded-[4px]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </DossierModalShell>
  );
}
