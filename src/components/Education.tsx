import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import {
  SectionHeader,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          description="Building strong theoretical foundations in computer science alongside practical software and AI systems engineering."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {EDUCATION.map((edu, index) => {
            const isCurrent = edu.status === 'Current';
            return (
              <motion.article
                key={edu.id}
                variants={staggerItemVariants}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#11141C]/80 p-7 backdrop-blur-md transition-colors duration-300 hover:border-[#36BFFA]/45 sm:p-8"
              >
                {/* Top Accent Line */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] ${
                    index === 0
                      ? 'bg-gradient-to-r from-[#7C5CFC] via-[#36BFFA] to-transparent'
                      : 'bg-gradient-to-r from-[#36BFFA] via-[#7C5CFC] to-transparent'
                  }`}
                />

                <div>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 ${
                        isCurrent
                          ? 'bg-[#7C5CFC]/15 text-[#7C5CFC]'
                          : 'bg-[#36BFFA]/12 text-[#36BFFA]'
                      }`}
                    >
                      <GraduationCap className="h-6 w-6" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                          isCurrent
                            ? 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                            : 'border border-white/10 bg-[#090B10] text-[#A1A1AA]'
                        }`}
                      >
                        {isCurrent && (
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        )}
                        {edu.status}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#090B10] px-3 py-1 font-mono-code text-xs text-[#A1A1AA]">
                        <Calendar className="h-3 w-3 text-[#36BFFA]" />
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
                    {edu.degree}
                  </h3>

                  <p className="mt-2 inline-flex items-start gap-2 text-sm font-medium text-[#36BFFA]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5CFC]" />
                    <span>{edu.institution}</span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">{edu.summary}</p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
