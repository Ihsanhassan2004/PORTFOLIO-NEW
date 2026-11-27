import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, type ProjectItem } from '../data/portfolio';
import { EASE_PREMIUM, Reveal, SectionHeader } from './MotionPrimitives';
import { AiTravelPlannerMockup, MuteEcommerceMockup } from './ProjectMockups';
import { GithubIcon } from './TechIcons';

function renderMockup(projectId: string, compact = false, interactive = false) {
  if (projectId === 'ai-travel-planner') {
    return <AiTravelPlannerMockup compact={compact} interactive={interactive} />;
  }
  return <MuteEcommerceMockup compact={compact} interactive={interactive} />;
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Featured Work"
          title="Selected Projects"
          description="Practical software products built with full-stack architectures, clean responsive interfaces, and intelligent recommendations."
        />

        <div className="space-y-10">
          {PROJECTS.map((project, index) => {
            const isFirst = index === 0;
            return (
              <Reveal key={project.id} delay={index * 0.08}>
                <article
                  className={`group relative overflow-hidden rounded-[2rem] border bg-[#11141C]/80 p-6 backdrop-blur-xl transition-all duration-500 sm:p-8 lg:p-10 ${
                    isFirst
                      ? 'border-[#7C5CFC]/35 shadow-[0_24px_80px_-20px_rgba(124,92,252,0.22)] hover:border-[#36BFFA]/50'
                      : 'border-white/10 hover:border-[#7C5CFC]/40'
                  }`}
                >
                  {/* Ambient Card Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-24 h-64 w-64 rounded-full blur-[110px] transition-opacity duration-500 ${
                      isFirst
                        ? '-right-20 bg-[#7C5CFC]/20 opacity-70 group-hover:opacity-100'
                        : '-left-20 bg-[#36BFFA]/15 opacity-50 group-hover:opacity-90'
                    }`}
                  />

                  <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Visual Mockup Preview */}
                    <div
                      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#090B10]/70 p-2 sm:p-3 ${
                        isFirst ? 'lg:col-span-7' : 'lg:order-2 lg:col-span-6'
                      }`}
                    >
                      <div className="overflow-hidden rounded-xl transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                        {renderMockup(project.id)}
                      </div>
                    </div>

                    {/* Details & Features */}
                    <div
                      className={`flex flex-col justify-between ${
                        isFirst ? 'lg:col-span-5' : 'lg:order-1 lg:col-span-6'
                      }`}
                    >
                      <div>
                        <div className="mb-4 flex flex-wrap items-center gap-2.5">
                          <span className="font-mono-code rounded-full border border-white/10 bg-[#090B10] px-3 py-1 text-xs font-semibold text-[#36BFFA]">
                            PROJECT {project.number}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7C5CFC]/30 bg-[#7C5CFC]/12 px-3 py-1 text-xs font-medium text-[#E4E4E7]">
                            {isFirst && <Sparkles className="h-3 w-3 text-[#7C5CFC]" />}
                            {project.category}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                          {project.description}
                        </p>

                        {/* Key Features */}
                        <div className="mt-6">
                          <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase">
                            <Layers className="h-3.5 w-3.5 text-[#36BFFA]" />
                            Key Features
                          </h4>
                          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                            {project.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[#D4D4D8] sm:text-[13px]"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C5CFC]" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Stack */}
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/10 bg-[#090B10]/85 px-2.5 py-1 font-mono-code text-[11px] font-medium text-[#A1A1AA]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                        <motion.button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center gap-2 rounded-full border border-[#7C5CFC]/50 bg-[#7C5CFC]/15 px-5 py-2.5 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#36BFFA]/60 hover:bg-[#7C5CFC]/25 sm:text-sm"
                        >
                          <Eye className="h-4 w-4 text-[#36BFFA]" />
                          <span>Inspect Interactive Mockup</span>
                        </motion.button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B10] px-4 py-2.5 text-xs font-semibold text-[#F5F5F5] hover:border-white/30"
                          >
                            <GithubIcon className="h-4 w-4" />
                            <span>GitHub</span>
                          </a>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#090B10]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Verified GitHub Profile CTA */}
        <Reveal delay={0.12} className="mt-10 flex justify-center">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#11141C]/80 px-6 py-3 text-sm font-medium text-[#A1A1AA] transition-all hover:border-[#36BFFA]/45 hover:text-[#F5F5F5]"
          >
            <GithubIcon className="h-4 w-4 text-[#36BFFA]" />
            <span>Explore more code and experiments on GitHub</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>

      {/* Interactive Project Spotlight Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#11141C] p-6 shadow-2xl sm:p-8"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-code text-xs font-semibold text-[#36BFFA]">
                    PROJECT {selectedProject.number} • {selectedProject.category}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="rounded-xl border border-white/10 bg-[#090B10] p-2 text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#F5F5F5]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-6">{renderMockup(selectedProject.id, true, true)}</div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {selectedProject.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-[#090B10]/85 p-4"
                  >
                    <p className="text-xs text-[#A1A1AA]">{item.label}</p>
                    <p className="mt-1 font-display text-sm font-semibold text-[#F5F5F5]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-[#090B10] px-3 py-1 font-mono-code text-xs text-[#E4E4E7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
