import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--on-bg))]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-full focus:bg-[rgb(var(--primary-container))] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[rgb(var(--on-primary-container))]"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Skills />
        <Projects />
        <Journey />
        <Certifications />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
