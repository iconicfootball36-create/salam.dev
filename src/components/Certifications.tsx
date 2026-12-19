import { useEffect, useState } from 'react';
import { Award, X } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolio';
import { useScrollReveal } from '../hooks/usePortfolioHooks';
import { PillButton } from './PillButton';

export function Certifications() {
  const { ref, isVisible } = useScrollReveal();
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      ref={ref}
      className="section-spacing"
      style={{ paddingTop: 0 }}
    >
      <div className="app-container">
        <div className={`section-heading reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <h2 className="display-heading section-heading-title">Certifications</h2>
            <p className="section-heading-subtitle">
              Completed core web engineering certifications from freeCodeCamp.
            </p>
          </div>
        </div>

        {/* Exact match to nadimdev.vercel.app education-card styling */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              className={`surface-card flex items-start gap-4 p-6 text-left cursor-pointer reveal ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ '--reveal-delay': `${idx * 90}ms` } as React.CSSProperties}
            >
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-[rgba(var(--on-surface),0.08)] bg-[rgba(var(--on-surface),0.06)] text-[rgb(var(--on-surface))]">
                <Award className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <h3 className="text-[1.0625rem] font-bold tracking-[-0.02em] leading-[1.3] text-[rgb(var(--on-surface))]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-[0.9375rem] text-[rgb(var(--on-surface-variant))]">
                  {cert.issuer}
                </p>
                <p className="mt-2 text-sm text-[rgba(var(--on-surface),0.5)]">
                  {cert.credentialScope}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[24px] border border-[rgba(var(--on-surface),0.1)] bg-[rgb(var(--surface-low))] p-7 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--on-surface),0.08)] bg-[rgba(var(--on-surface),0.06)] text-[rgb(var(--primary))]">
                <Award className="w-5 h-5" strokeWidth={1.75} />
              </span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.08)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p
              className="mt-5 text-sm font-semibold"
              style={{ color: 'rgb(var(--primary))' }}
            >
              {selectedCert.issuer} · {selectedCert.credentialScope}
            </p>
            <h3
              id="cert-modal-title"
              className="display-heading mt-1 text-[clamp(1.6rem,4vw,2.2rem)]"
            >
              {selectedCert.title}
            </h3>

            <p className="mt-4 leading-[1.65] text-[rgb(var(--on-surface-variant))]">
              {selectedCert.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedCert.topics.map((topic) => (
                <span key={topic} className="tag-pill">
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <PillButton href={selectedCert.curriculumUrl} variant="solid" external>
                View on freeCodeCamp
              </PillButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
