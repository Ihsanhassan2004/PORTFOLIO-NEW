import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import portraitImg from '../assets/ihsan-portrait.png';
import { PERSONAL_INFO } from '../data/portfolio';
import { EASE_PREMIUM } from './MotionPrimitives';
import { GithubIcon, LinkedinIcon, TechBadgeIcon } from './TechIcons';

const FLOATING_TECH = [
  {
    name: 'Python',
    label: 'Python',
    position: 'left-0 top-6 sm:-left-6 sm:top-10',
    floatClass: 'animate-float-slow',
    delay: 0.45,
  },
  {
    name: 'React',
    label: 'React',
    position: 'right-0 top-10 sm:-right-7 sm:top-14',
    floatClass: 'animate-float-delayed',
    delay: 0.55,
  },
  {
    name: 'Flask',
    label: 'Flask',
    position: '-right-2 bottom-28 sm:-right-8 sm:bottom-32',
    floatClass: 'animate-float-slow',
    delay: 0.65,
  },
  {
    name: 'JavaScript',
    label: 'JavaScript',
    position: '-left-2 bottom-24 sm:-left-7 sm:bottom-28',
    floatClass: 'animate-float-delayed',
    delay: 0.75,
  },
  {
    name: 'SQL',
    label: 'SQL',
    position: 'right-6 -bottom-3 sm:right-10 sm:-bottom-4',
    floatClass: 'animate-float-slow',
    delay: 0.85,
  },
];

function useTypewriter(words: string[], disabled: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(disabled ? words[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (disabled) {
      setText(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let timeoutId: number;

    if (!deleting && text === currentWord) {
      timeoutId = window.setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && text === '') {
      timeoutId = window.setTimeout(() => {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 240);
    } else {
      const speed = deleting ? 36 : 68;
      timeoutId = window.setTimeout(() => {
        setText(
          deleting
            ? currentWord.slice(0, Math.max(0, text.length - 1))
            : currentWord.slice(0, text.length + 1)
        );
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [text, deleting, wordIndex, words, disabled]);

  return text;
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const typedTitle = useTypewriter(PERSONAL_INFO.titles, prefersReducedMotion);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#11141C]/85 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#36BFFA] uppercase"
          >
            <span className="h-2 w-2 rounded-full bg-[#7C5CFC] shadow-[0_0_12px_#7C5CFC]" />
            <span>{PERSONAL_INFO.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
            className="font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-[4rem] xl:text-[4.45rem] xl:leading-[1.05]"
          >
            {PERSONAL_INFO.name}
          </motion.h1>

          {/* Animated Typing Title */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_PREMIUM }}
            className="mt-4 flex min-h-[2.4rem] items-center sm:min-h-[2.8rem]"
          >
            <p
              className="font-display text-xl font-semibold tracking-tight sm:text-2xl lg:text-[1.7rem]"
              aria-live="polite"
            >
              <span className="bg-gradient-to-r from-[#7C5CFC] via-[#A78BFA] to-[#36BFFA] bg-clip-text text-transparent">
                {typedTitle}
              </span>
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-6 w-[2.5px] translate-y-1 animate-pulse rounded-full bg-[#36BFFA] sm:h-7"
                />
              )}
            </p>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_PREMIUM }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {PERSONAL_INFO.heroDescription}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE_PREMIUM }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              onClick={() => scrollToSection('projects')}
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#7C5CFC] to-[#36BFFA] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-8px_rgba(124,92,252,0.55)] transition-shadow hover:shadow-[0_14px_42px_-6px_rgba(54,191,250,0.6)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.a
              href={PERSONAL_INFO.resumePath}
              download="Ihsan_Hassan_E_Resume.pdf"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#11141C]/85 px-6 py-3.5 text-sm font-semibold text-[#F5F5F5] backdrop-blur-md transition-colors hover:border-[#36BFFA]/50 hover:bg-[#11141C]"
            >
              <Download className="h-4 w-4 text-[#36BFFA]" />
              <span>Download Resume</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={() => scrollToSection('contact')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-5 py-3.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:bg-white/[0.04] hover:text-[#F5F5F5]"
            >
              <Send className="h-4 w-4 text-[#7C5CFC]" />
              <span>Contact Me</span>
            </motion.button>
          </motion.div>

          {/* Recruiter Quick Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: EASE_PREMIUM }}
            className="mt-9 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 text-sm text-[#A1A1AA]"
          >
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ihsan Hassan E GitHub Profile"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141C]/70 px-3 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#7C5CFC]/50 hover:text-[#36BFFA]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ihsan Hassan E LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141C]/70 px-3 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#36BFFA]/50 hover:text-[#36BFFA]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#11141C]/70 px-3 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-white/25"
            >
              <Mail className="h-3.5 w-3.5 text-[#7C5CFC]" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-2 py-1 text-xs text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 text-[#36BFFA]" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
          </motion.div>
        </div>

        {/* Right Portrait Showcase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: EASE_PREMIUM }}
          className="relative mx-auto flex w-full max-w-[360px] flex-col items-center justify-center sm:max-w-[400px] lg:col-span-5 lg:max-w-[420px]"
        >
          {/* Ambient Back Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-[#7C5CFC]/30 via-[#36BFFA]/20 to-transparent blur-3xl"
          />

          {/* Portrait Container with Animated Gradient Border */}
          <div className="group relative w-full rounded-[2.25rem] p-[1.5px]">
            {/* Rotating Animated Gradient Rim */}
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute -inset-[1px] rounded-[2.3rem] opacity-75"
              style={{
                background:
                  'conic-gradient(from 0deg, #7C5CFC, #36BFFA, rgba(255,255,255,0.08) 45%, #7C5CFC)',
              }}
            />

            {/* Inner Studio Frame */}
            <div className="relative overflow-hidden rounded-[2.2rem] bg-[#11141C] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              {/* Studio Backlight */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(124,92,252,0.28),rgba(54,191,250,0.12)_42%,rgba(9,11,16,0.92)_85%)]"
              />
              {/* Subtle Radial Halo behind Head */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#36BFFA]/15 blur-2xl"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden pt-4">
                <img
                  src={portraitImg}
                  alt="Ihsan Hassan E — Python & Full Stack Developer"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  loading="eager"
                  decoding="async"
                />
                {/* Bottom Gradient Vignette for Seamless Studio Anchor */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090B10] via-[#090B10]/55 to-transparent"
                />
              </div>

              {/* Availability Status Badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#090B10]/80 px-4 py-2.5 backdrop-blur-xl">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs font-medium text-[#F5F5F5] sm:text-sm">
                    {PERSONAL_INFO.availability}
                  </span>
                </div>
                <span className="font-mono-code text-[11px] text-[#36BFFA]">MCA &apos;27</span>
              </div>
            </div>
          </div>

          {/* Floating Tech Stack Badges (Desktop/Tablet perimeter) */}
          {FLOATING_TECH.map((tech) => (
            <motion.div
              key={tech.name}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: tech.delay, ease: EASE_PREMIUM }}
              className={`absolute z-10 hidden sm:flex ${tech.position} ${tech.floatClass}`}
            >
              <div className="glass-surface flex items-center gap-2 rounded-2xl px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-105 hover:border-[#36BFFA]/40">
                <TechBadgeIcon name={tech.name} className="h-5 w-5" />
                <span className="text-xs font-semibold text-[#F5F5F5]">{tech.label}</span>
              </div>
            </motion.div>
          ))}

          {/* Mobile Tech Stack Pills */}
          <div className="mt-5 flex flex-wrap justify-center gap-2 sm:hidden">
            {FLOATING_TECH.map((tech) => (
              <div
                key={tech.name}
                className="glass-surface inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#F5F5F5]"
              >
                <TechBadgeIcon name={tech.name} className="h-4 w-4" />
                <span>{tech.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
