import { useState } from 'react';
import { User } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollReveal } from '../hooks/usePortfolioHooks';

export function About() {
  const { ref, isVisible } = useScrollReveal();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" ref={ref} className="section-spacing">
      <div className="app-container">
        <div className={`section-heading reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <h2 className="display-heading section-heading-title">About</h2>
          </div>
        </div>

        {/* Exact 1.5fr / 1fr asymmetric grid from nadimdev.vercel.app */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-16">
          <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
            <p className="text-[clamp(1.1875rem,2.2vw,1.75rem)] font-semibold leading-[1.4] tracking-[-0.025em] text-[rgb(var(--on-bg))]">
              I&apos;m {PROFILE.name}, a self-taught developer from Nigeria who started learning
              frontend development in 2024—focused on turning real ideas into useful digital
              products.
            </p>

            <p className="mt-5 text-[1.125rem] leading-[1.65] text-[rgb(var(--on-surface-variant))]">
              What began as curiosity about how modern interfaces work quickly grew into a
              disciplined daily practice. Starting from HTML, CSS, and JavaScript, I moved into
              React, TypeScript, Firebase, Firestore, and Node.js—always learning by building
              software that solves concrete problems around me.
            </p>

            <p className="mt-5 text-[1.125rem] leading-[1.65] text-[rgb(var(--on-surface-variant))]">
              I&apos;m also the founder of{' '}
              <a
                href={PROFILE.coreStackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4 transition-colors"
                style={{ color: 'rgb(var(--primary))' }}
              >
                CoreStack Digital
              </a>
              , a technology company created to build and own useful digital products. Right now,
              I&apos;m working toward becoming a well-rounded software engineer while studying at
              Federal University Oye-Ekiti and exploring Solana, blockchain development, and Web3.
            </p>
          </div>

          <div
            className={`flex flex-col gap-4 reveal ${isVisible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
          >
            {/* Personal Portrait Card */}
            <div className="surface-card overflow-hidden p-2.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[14px] bg-[rgb(var(--surface-low))]">
                {!imgFailed ? (
                  <img
                    src={PROFILE.portrait}
                    alt={PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <User className="w-10 h-10 opacity-40 mb-2" />
                    <p className="font-bold">{PROFILE.name}</p>
                    <p className="text-xs text-[rgb(var(--on-surface-variant))]">{PROFILE.role}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Compact side profile card matching reference .about-languages */}
            <div className="surface-card p-6">
              <h3 className="text-base font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))]">
                Quick Facts
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <span className="tag-pill">Nigeria</span>
                <span className="tag-pill">FUOYE</span>
                <span className="tag-pill">Started 2024</span>
                <span className="tag-pill">Founder @ CoreStack Digital</span>
                <span className="tag-pill">Web3 &amp; Solana</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
