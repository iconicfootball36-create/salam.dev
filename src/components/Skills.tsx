import { Code2, Compass, Server } from 'lucide-react';
import { SKILLS, SkillCategory } from '../data/portfolio';
import { useScrollReveal } from '../hooks/usePortfolioHooks';
import { TechMark } from './TechIcon';

const CATEGORIES: {
  id: SkillCategory;
  title: string;
  description: string;
  footer: string;
  icon: typeof Code2;
}[] = [
  {
    id: 'Frontend',
    title: 'Frontend Development',
    description:
      'Crafting clean, responsive, and accessible user interfaces with modern web fundamentals and type-safe component architecture.',
    footer: 'HTML · CSS · JavaScript · React · TypeScript',
    icon: Code2,
  },
  {
    id: 'Backend & Tools',
    title: 'Backend & Tooling',
    description:
      'Wiring reliable cloud backends, structured databases, server runtimes, and disciplined version-control workflows to ship real products.',
    footer: 'Firebase · Firestore · Git · GitHub · Node.js',
    icon: Server,
  },
  {
    id: 'Exploring',
    title: 'Exploring Web3',
    description:
      'Actively studying decentralized systems, smart contract fundamentals, and high-speed blockchain tooling for the next wave of software.',
    footer: 'Solana · Blockchain Development · Web3',
    icon: Compass,
  },
];

export function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className="section-spacing pb-0"
      style={{ paddingBottom: 0 }}
    >
      <div className="app-container">
        <div className={`section-heading reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <h2 className="display-heading section-heading-title">Skills &amp; Technologies</h2>
            <p className="section-heading-subtitle">
              The tools I build with today and the emerging technologies I&apos;m exploring next.
            </p>
          </div>
        </div>

        {/* 3-Column signature surface-card grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            const items = SKILLS.filter((s) => s.category === category.id);
            return (
              <div
                key={category.id}
                className={`surface-card flex flex-col p-[22px] sm:p-7 reveal ${
                  isVisible ? 'is-visible' : ''
                }`}
                style={{ '--reveal-delay': `${idx * 90}ms` } as React.CSSProperties}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-[rgba(var(--on-surface),0.08)] bg-[rgba(var(--on-surface),0.06)] text-[rgb(var(--on-surface))]">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="text-[1.0625rem] sm:text-[1.1875rem] font-bold tracking-[-0.03em] leading-[1.25] text-[rgb(var(--on-surface))]">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-[18px] text-[0.9375rem] sm:text-base leading-[1.55] text-[rgb(var(--on-surface-variant))]">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill.id} className="tag-pill">
                      <TechMark id={skill.id} className="w-3.5 h-3.5 opacity-80" />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>

                <p className="mt-auto pt-5 text-sm leading-relaxed text-[rgba(var(--on-surface),0.5)]">
                  {category.footer}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Signature Infinite Scrolling Skills Marquee */}
      <div
        className={`marquee marquee--fade mt-[72px] reveal ${isVisible ? 'is-visible' : ''}`}
        style={
          {
            '--marquee-duration': '50s',
            '--marquee-gap': '12px',
          } as React.CSSProperties
        }
        aria-label="Technologies marquee"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              {SKILLS.map((skill) => (
                <span key={`${dup}-${skill.id}`} className="skill-pill">
                  <TechMark
                    id={skill.id}
                    className="w-4 h-4 text-[rgb(var(--on-surface-variant))]"
                  />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
