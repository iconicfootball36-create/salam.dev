import {
  Blocks,
  Box,
  Braces,
  Code2,
  Database,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

export function TechMark({ id, className = 'w-5 h-5' }: { id: string; className?: string }) {
  switch (id) {
    case 'html':
      return <Code2 className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'css':
      return <Layers className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'javascript':
      return <Braces className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'typescript':
      return <Terminal className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'firebase':
      return <Flame className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'firestore':
      return <Database className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'github':
      return <GithubIcon className={className} />;
    case 'nodejs':
      return <Server className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'solana':
      return <Zap className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'blockchain':
      return <Blocks className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'web3':
      return <Globe className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={1.6} aria-hidden="true" />;
    default:
      return <Box className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function GithubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function XIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function LinkedinIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function WhatsappIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.004 2C6.486 2 2 6.486 2 12.004c0 1.933.548 3.74 1.498 5.27L2 22l4.866-1.463a9.953 9.953 0 005.138 1.471h.004C17.526 22.008 22.012 17.522 22.012 12.004 22.012 6.486 17.522 2 12.004 2zm0 18.211h-.003a8.18 8.18 0 01-4.171-1.142l-.299-.178-3.103.933.949-3.025-.195-.31a8.174 8.174 0 01-1.253-4.385c0-4.525 3.681-8.206 8.208-8.206 4.524 0 8.206 3.681 8.206 8.206 0 4.526-3.682 8.207-8.207 8.207z" />
    </svg>
  );
}
