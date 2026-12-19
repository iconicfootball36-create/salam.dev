import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-[rgba(var(--on-surface),0.06)] bg-[rgb(var(--bg))] pt-16">
      <div className="app-container">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div className="flex gap-14">
            <div className="flex flex-col gap-1.5">
              <span className="mb-1.5 text-[0.9375rem] text-[rgb(var(--on-surface-variant))]">
                Navigate
              </span>
              {[
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'Journey', href: '#journey' },
                { label: 'About', href: '#about' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="mb-1.5 text-[0.9375rem] text-[rgb(var(--on-surface-variant))]">
                Connect
              </span>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
              >
                X
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
              >
                Email
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-semibold text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-sm text-[rgb(var(--on-surface-variant))]">
              © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.brand}). {PROFILE.location}.
            </p>
          </div>
        </div>
      </div>

      {/* Signature Giant Footer Wordmark */}
      <div
        aria-hidden="true"
        className="giant-wordmark mt-12 mb-[-0.06em] text-center text-[rgb(var(--on-bg))]"
      >
        salam
        <span style={{ color: 'rgb(var(--primary))' }}>.</span>
        dev
      </div>
    </footer>
  );
}
