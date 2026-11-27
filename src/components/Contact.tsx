import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { buildMailtoUrl, submitContactForm } from '../config/contact';
import { PERSONAL_INFO } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';
import { GithubIcon, LinkedinIcon } from './TechIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warning' | 'error';
    message: string;
    showMailtoFallback?: boolean;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a clear subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitContactForm({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      if (result.ok) {
        setFeedback({
          type: 'success',
          message: result.message,
        });
        setForm({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        setFeedback({
          type: 'warning',
          message: result.message,
          showMailtoFallback: true,
        });
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to reach the email delivery service right now.';
      setFeedback({
        type: 'error',
        message: `${errorMessage} You can send your message directly using your email app below.`,
        showMailtoFallback: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = buildMailtoUrl(form);

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build Something Amazing Together."
          description="I'm always interested in discussing technology, collaborating on projects, and exploring new opportunities."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Recruiter-Friendly Direct Channels + Animated Visual Beacon */}
          <Reveal className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#11141C]/80 p-6 backdrop-blur-md sm:p-8">
              {/* Decorative Orbital Signal Graphic */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full border border-[#7C5CFC]/20"
              >
                <div className="absolute inset-4 rounded-full border border-[#36BFFA]/20" />
                <div className="absolute inset-9 rounded-full bg-gradient-to-tr from-[#7C5CFC]/20 to-[#36BFFA]/20 blur-xl" />
              </div>

              <div className="mb-6 flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36BFFA] opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#36BFFA]" />
                </span>
                <span className="font-mono-code text-xs font-medium tracking-wider text-[#36BFFA] uppercase">
                  Direct Channels • {PERSONAL_INFO.availability}
                </span>
              </div>

              <div className="space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#090B10]/85 p-3.5 transition-colors hover:border-[#7C5CFC]/45">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C5CFC]/15 text-[#7C5CFC]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#A1A1AA]">Email</p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5]">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="rounded-lg border border-white/10 p-2 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F5]"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#090B10]/85 p-3.5 transition-colors hover:border-[#36BFFA]/45">
                  <a href={PERSONAL_INFO.phoneHref} className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#36BFFA]/12 text-[#36BFFA]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#A1A1AA]">Phone</p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5]">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="rounded-lg border border-white/10 p-2 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F5]"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#090B10]/85 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#F5F5F5]">
                    <MapPin className="h-4 w-4 text-[#36BFFA]" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#A1A1AA]">Location</p>
                    <p className="text-sm font-medium text-[#F5F5F5]">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>

              {/* Social + Resume Quick Row */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#090B10] px-4 py-3 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#36BFFA]/50 hover:text-[#36BFFA]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#090B10] px-4 py-3 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#7C5CFC]/50 hover:text-[#C4B5FD]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Ihsan_Hassan_E_Resume.pdf"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#7C5CFC]/40 bg-[#7C5CFC]/15 px-4 py-3 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#36BFFA]/55 hover:bg-[#7C5CFC]/25"
              >
                <Download className="h-4 w-4 text-[#36BFFA]" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-[#11141C]/80 p-6 backdrop-blur-md sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium tracking-wide text-[#E4E4E7]"
                  >
                    Full Name <span className="text-[#36BFFA]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Mercer"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/45 transition-colors focus:border-[#7C5CFC] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium tracking-wide text-[#E4E4E7]"
                  >
                    Email Address <span className="text-[#36BFFA]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/45 transition-colors focus:border-[#7C5CFC] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#E4E4E7]"
                >
                  Subject <span className="text-[#36BFFA]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Internship / Full Stack Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className="w-full rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/45 transition-colors focus:border-[#7C5CFC] focus:outline-none"
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#E4E4E7]"
                >
                  Message <span className="text-[#36BFFA]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about your team, project, or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#090B10]/90 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1AA]/45 transition-colors focus:border-[#7C5CFC] focus:outline-none"
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-2xl border p-4 text-sm ${
                    feedback.type === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                      : feedback.type === 'warning'
                        ? 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                        : 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div className="space-y-2">
                      <p className="leading-relaxed">{feedback.message}</p>
                      {feedback.showMailtoFallback && (
                        <a
                          href={mailtoFallback}
                          className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#090B10]/80 px-3 py-1.5 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#36BFFA]"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#36BFFA]" />
                          <span>Send via Default Email App</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#A1A1AA]">
                  Direct delivery configured for{' '}
                  <span className="text-[#E4E4E7]">{PERSONAL_INFO.email}</span>
                </p>

                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C5CFC] to-[#36BFFA] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-8px_rgba(124,92,252,0.55)] transition-opacity disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
