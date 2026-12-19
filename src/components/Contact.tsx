import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollReveal } from '../hooks/usePortfolioHooks';
import { PillButton } from './PillButton';
import { GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from './TechIcon';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a short message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    const text = `From: ${submitted.name} (${submitted.email})\n\n${submitted.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setCopiedMessage(false);
    }
  };

  const buildMailtoUrl = (data: FormState) => {
    const subject = encodeURIComponent(`Hello Abdulsalam — from ${data.name}`);
    const body = encodeURIComponent(
      `Hi Abdulsalam,\n\n${data.message}\n\nBest regards,\n${data.name}\n${data.email}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappUrl = (data: FormState) => {
    const text = encodeURIComponent(
      `Hi Abdulsalam, I'm ${data.name} (${data.email}).\n\n${data.message}`
    );
    return `${PROFILE.socials.whatsapp}?text=${text}`;
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="app-container section-spacing flex flex-col items-center text-center"
    >
      <div className={`availability-badge reveal ${isVisible ? 'is-visible' : ''}`}>
        <span className="pulse-dot" aria-hidden="true" />
        <span>Open for collaborations &amp; opportunities</span>
      </div>

      <h2
        className={`display-heading mt-7 max-w-[14ch] text-[clamp(2.5rem,9vw,7rem)] reveal ${
          isVisible ? 'is-visible' : ''
        }`}
        style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
      >
        Have an idea? Let&apos;s build something meaningful.
      </h2>

      <p
        className={`mt-5 max-w-[40rem] text-[clamp(1.0625rem,1.6vw,1.25rem)] font-medium text-[rgb(var(--on-surface-variant))] reveal ${
          isVisible ? 'is-visible' : ''
        }`}
        style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
      >
        Reach out directly via email, connect on social platforms, or send a note below.
      </p>

      {/* Centered row of PillButton actions matching nadimdev.vercel.app */}
      <div
        className={`mt-8 flex w-full max-w-[320px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center reveal ${
          isVisible ? 'is-visible' : ''
        }`}
        style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
      >
        <PillButton href={`mailto:${PROFILE.email}`} variant="solid" className="justify-between">
          Email me
        </PillButton>
        <PillButton
          href={PROFILE.socials.whatsapp}
          variant="outline"
          external
          icon={<WhatsappIcon className="w-4 h-4" />}
          className="justify-between"
        >
          WhatsApp
        </PillButton>
        <PillButton
          href={PROFILE.socials.github}
          variant="outline"
          external
          icon={<GithubIcon className="w-4 h-4" />}
          className="justify-between"
        >
          GitHub
        </PillButton>
        <PillButton
          href={PROFILE.socials.x}
          variant="outline"
          external
          icon={<XIcon className="w-3.5 h-3.5" />}
          className="justify-between"
        >
          X
        </PillButton>
        <PillButton
          href={PROFILE.socials.linkedin}
          variant="outline"
          external
          icon={<LinkedinIcon className="w-4 h-4" />}
          className="justify-between"
        >
          LinkedIn
        </PillButton>
      </div>

      {/* Centered rounded surface-card contact form */}
      <div
        className={`surface-card mt-16 w-full max-w-[40rem] rounded-[24px] p-[22px] text-left sm:p-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
        style={{ '--reveal-delay': '240ms' } as React.CSSProperties}
      >
        {submitted ? (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(var(--on-surface),0.08)] text-[rgb(var(--primary))]">
                <Check className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))]">
                  Your message is ready to send
                </h3>
                <p className="text-sm text-[rgb(var(--on-surface-variant))]">
                  Launch your email app or copy it to deliver to {PROFILE.email}.
                </p>
              </div>
            </div>

            <div className="rounded-[14px] border border-[rgba(var(--on-surface),0.08)] bg-[rgba(var(--on-surface),0.03)] p-4 text-sm">
              <p className="text-xs text-[rgb(var(--on-surface-variant))]">
                From {submitted.name} ({submitted.email})
              </p>
              <p className="mt-2 whitespace-pre-wrap leading-relaxed text-[rgb(var(--on-surface))]">
                {submitted.message}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={buildWhatsappUrl(submitted)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[14px] bg-[rgb(var(--primary-container))] px-5 text-sm font-bold text-[rgb(var(--on-primary-container))] hover:opacity-90 transition-opacity"
              >
                <WhatsappIcon className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>

              <a
                href={buildMailtoUrl(submitted)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[14px] border border-[rgba(var(--on-surface),0.16)] px-5 text-sm font-semibold text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.06)] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Open in Email App</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--on-surface-variant))] hover:text-[rgb(var(--on-surface))] transition-colors cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-3.5 h-3.5" style={{ color: 'rgb(var(--primary))' }} />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setForm({ name: '', email: '', message: '' });
                  setErrors({});
                }}
                className="inline-flex items-center gap-1.5 text-sm text-[rgb(var(--on-surface-variant))] hover:text-[rgb(var(--on-surface))] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Write another message</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-semibold text-[rgb(var(--on-surface))]"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                className={`w-full rounded-[14px] border bg-[rgba(var(--on-surface),0.03)] px-4 py-3 text-sm text-[rgb(var(--on-surface))] placeholder:text-[rgb(var(--on-surface-variant))] placeholder:opacity-60 focus:outline-none transition-colors ${
                  errors.name
                    ? 'border-red-500/70'
                    : 'border-[rgba(var(--on-surface),0.12)] focus:border-[rgb(var(--primary))]'
                }`}
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-xs text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-semibold text-[rgb(var(--on-surface))]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                className={`w-full rounded-[14px] border bg-[rgba(var(--on-surface),0.03)] px-4 py-3 text-sm text-[rgb(var(--on-surface))] placeholder:text-[rgb(var(--on-surface-variant))] placeholder:opacity-60 focus:outline-none transition-colors ${
                  errors.email
                    ? 'border-red-500/70'
                    : 'border-[rgba(var(--on-surface),0.12)] focus:border-[rgb(var(--primary))]'
                }`}
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-xs text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-semibold text-[rgb(var(--on-surface))]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about what you want to build..."
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                className={`w-full resize-y rounded-[14px] border bg-[rgba(var(--on-surface),0.03)] px-4 py-3 text-sm text-[rgb(var(--on-surface))] placeholder:text-[rgb(var(--on-surface-variant))] placeholder:opacity-60 focus:outline-none transition-colors ${
                  errors.message
                    ? 'border-red-500/70'
                    : 'border-[rgba(var(--on-surface),0.12)] focus:border-[rgb(var(--primary))]'
                }`}
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-xs text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[14px] bg-[rgb(var(--primary-container))] px-5 text-sm font-bold tracking-[-0.01em] text-[rgb(var(--on-primary-container))] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Message</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[14px] border border-[rgba(var(--on-surface),0.16)] px-5 text-sm font-bold tracking-[-0.01em] text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.06)] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4" style={{ color: 'rgb(var(--primary))' }} />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <p className="pt-2 text-center text-[0.8125rem] text-[rgba(var(--on-surface),0.5)]">
              WhatsApp: {PROFILE.whatsappDisplay} · Or email {PROFILE.email}.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
