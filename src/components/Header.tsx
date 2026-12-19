import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { useActiveSection } from '../hooks/usePortfolioHooks';

const SECTION_IDS = [...NAV_LINKS.map((l) => l.id), 'contact'];

export function Header() {
  const activeId = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('salamdev-theme');
    const shouldBeDark = saved ? saved === 'dark' : true;
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle('dark', shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('salamdev-theme', next ? 'dark' : 'light');
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const links = [
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`app-header ${scrolled ? 'app-header--scrolled' : ''} ${
        menuOpen ? 'app-header--open' : ''
      }`}
    >
      <div className="nav-shell">
        <div className="nav-bar">
          {/* Left Wordmark */}
          <a
            href="#top"
            className="nav-wordmark"
            onClick={() => setMenuOpen(false)}
          >
            salam
            <span style={{ color: 'rgb(var(--primary))' }}>.</span>
            dev
          </a>

          {/* Centered Links (Desktop) */}
          <nav aria-label="Primary navigation" className="nav-links hidden md:flex">
            {links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Theme toggle + Mobile menu toggle */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.08)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.08)] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expanding Mobile Drawer inside the floating pill shell */}
        <div id="mobile-menu" className="nav-menu md:hidden">
          <div className="nav-menu-inner">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-[1.0625rem] font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))] hover:text-[rgb(var(--primary))] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 pt-3 border-t border-[rgba(var(--on-surface),0.08)] text-sm font-semibold text-[rgb(var(--on-surface-variant))]"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
