import { JOURNEY_ITEMS } from '../data/portfolio';
import { useScrollReveal } from '../hooks/usePortfolioHooks';

export function Journey() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="journey" ref={ref} className="section-spacing">
      <div className="app-container">
        <div className={`section-heading reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <h2 className="display-heading section-heading-title">Experience &amp; Education</h2>
            <p className="section-heading-subtitle">
              A self-taught path shaped by shipping real products and ongoing academic study.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4">
          {JOURNEY_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className={`surface-card flex flex-col gap-[18px] p-7 md:flex-row md:gap-10 md:p-9 reveal ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ '--reveal-delay': `${idx * 90}ms` } as React.CSSProperties}
            >
              <div className="md:flex-[0_0_220px]">
                <p className="font-semibold text-[rgb(var(--on-surface))]">{item.period}</p>
                <p className="mt-1 text-sm text-[rgb(var(--on-surface-variant))]">
                  {item.type} · {item.location}
                </p>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-[1.25rem] sm:text-[1.5rem] font-extrabold tracking-[-0.04em] leading-[1.15] text-[rgb(var(--on-surface))]">
                  {item.title}
                </h3>
                <p
                  className="mt-1 font-semibold"
                  style={{ color: 'rgb(var(--primary))' }}
                >
                  {item.organization}
                </p>
                <p className="mt-3.5 max-w-[46rem] leading-[1.6] text-[rgb(var(--on-surface-variant))]">
                  {item.summary}
                </p>
                <div className="mt-[18px] flex flex-wrap gap-2">
                  {item.focus.map((entry) => (
                    <span key={entry} className="tag-pill">
                      {entry}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
