import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Code, GitBranch, Layers } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { EASE_PREMIUM, Reveal, SectionHeader } from './MotionPrimitives';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Experience"
          title="Professional Journey"
          description="Hands-on engineering experience translating requirements into structured frontend components and integrated RESTful services."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Vertical Timeline */}
          <div className="relative pl-8 sm:pl-10 lg:col-span-8">
            {/* Animated Vertical Line */}
            <motion.div
              initial={prefersReducedMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: EASE_PREMIUM }}
              style={{ transformOrigin: 'top' }}
              aria-hidden="true"
              className="absolute left-3 top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-[#7C5CFC] via-[#36BFFA] to-white/10 sm:left-3.5"
            />

            <div className="space-y-8">
              {EXPERIENCES.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.1}>
                  <div className="relative rounded-3xl border border-white/10 bg-[#11141C]/80 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#7C5CFC]/45 sm:p-8">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.15rem] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-[#36BFFA]/70 bg-[#090B10] shadow-[0_0_20px_rgba(54,191,250,0.55)] sm:-left-[2.55rem]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#36BFFA]" />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                      <div>
                        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#7C5CFC]/35 bg-[#7C5CFC]/15 px-3 py-1 text-xs font-medium text-[#E4E4E7]">
                          <Briefcase className="h-3.5 w-3.5 text-[#7C5CFC]" />
                          {exp.type}
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#F5F5F5] sm:text-2xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#36BFFA]">{exp.company}</p>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#090B10]/85 px-3.5 py-2 font-mono-code text-xs text-[#A1A1AA]">
                        <Calendar className="h-3.5 w-3.5 text-[#7C5CFC]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base"
                        >
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#36BFFA]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2 pt-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-[#090B10]/90 px-3 py-1 font-mono-code text-xs text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Engineering Focus Highlights Card */}
          <Reveal delay={0.14} className="lg:col-span-4">
            <div className="h-full rounded-3xl border border-white/10 bg-[#11141C]/65 p-6 backdrop-blur-md sm:p-7">
              <p className="font-mono-code text-xs tracking-wider text-[#36BFFA] uppercase">
                Key Takeaways
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F5F5]">
                Production Workflow Exposure
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                Practical full-stack development lifecycle applying component architecture, API
                integration, and collaborative Git workflows.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Code,
                    title: 'Component Architecture',
                    text: 'Modular Angular views, services & strongly typed TypeScript interfaces.',
                  },
                  {
                    icon: Layers,
                    title: 'API & Data Integration',
                    text: 'Connecting responsive UI state cleanly to backend REST endpoints.',
                  },
                  {
                    icon: GitBranch,
                    title: 'Team Collaboration',
                    text: 'Structured branch-based Git version control in a team environment.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#090B10]/70 p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7C5CFC]/15 text-[#7C5CFC]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#F5F5F5]">{item.title}</h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#A1A1AA]">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
