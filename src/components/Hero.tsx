import { ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { PillButton } from './PillButton';
import { GithubIcon, XIcon } from './TechIcon';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--nav-offset)] isolate"
    >
      {/* Signature peach/amber radial hero glow */}
      <div className="hero-glow" aria-hidden="true" />

      {/* Main Hero Content */}
      <div className="app-container flex flex-1 flex-col items-start justify-center py-8 sm:py-6">
        <div className="hero-in availability-badge" style={{ animationDelay: '0ms' }}>
          <span className="pulse-dot" aria-hidden="true" />
          <span>Available for collaborations &amp; opportunities</span>
        </div>

        <h1
          className="hero-in mt-6 max-w-[36rem] text-[clamp(1.85rem,3.6vw,2.95rem)] font-bold leading-[1.1] tracking-[-0.04em] text-[rgb(var(--on-bg))]"
          style={{ animationDelay: '80ms' }}
        >
          Building digital experiences that solve{' '}
          <span style={{ color: 'rgb(var(--primary))' }}>real problems.</span>
        </h1>

        <p
          className="hero-in mt-4 max-w-[32rem] text-[1.0625rem] font-medium leading-[1.55] text-[rgb(var(--on-surface-variant))]"
          style={{ animationDelay: '160ms' }}
        >
          I&apos;m {PROFILE.name}, a software engineer passionate about building useful digital
          products, exploring emerging technologies and turning ideas into reality.
        </p>

        <div
          className="hero-in mt-8 flex flex-wrap items-center gap-3"
          style={{ animationDelay: '240ms' }}
        >
          <PillButton href="#contact" variant="solid">
            Let&apos;s Talk
          </PillButton>
          <PillButton
            href="#projects"
            variant="outline"
            icon={<ArrowDownRight className="w-4 h-4" strokeWidth={2.2} />}
          >
            View My Projects
          </PillButton>
        </div>

        <div
          className="hero-in mt-7 flex items-center gap-5 text-sm font-semibold text-[rgb(var(--on-surface-variant))]"
          style={{ animationDelay: '320ms' }}
        >
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[rgb(var(--on-surface))] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[rgb(var(--on-surface))] transition-colors"
          >
            <XIcon className="w-3.5 h-3.5" />
            <span>X</span>
          </a>
          <span aria-hidden="true" className="opacity-30">
            ·
          </span>
          <span>Nigeria</span>
        </div>
      </div>

      {/* Signature giant bottom edge-to-edge wordmark */}
      <div aria-hidden="true" className="hero-wordmark giant-wordmark">
        salam
        <span style={{ color: 'rgb(var(--primary))' }}>.</span>
        dev
      </div>
    </section>
  );
}
