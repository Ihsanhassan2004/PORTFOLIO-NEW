import { motion } from 'framer-motion';
import { Award, Calendar, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import {
  SectionHeader,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

export function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Certifications"
          title="Credentials & Continuous Learning"
          description="Verified training across full-stack MERN development, cloud computing, data analytics, and cybersecurity fundamentals."
        />

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {CERTIFICATIONS.map((cert) => {
            const isCyan = cert.accent === 'cyan';
            return (
              <motion.article
                key={cert.id}
                variants={staggerItemVariants}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#11141C]/80 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#7C5CFC]/45 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -bottom-12 h-32 w-32 rounded-full blur-3xl transition-opacity duration-300 group-hover:opacity-90 ${
                    isCyan ? 'bg-[#36BFFA]/15 opacity-25' : 'bg-[#7C5CFC]/15 opacity-25'
                  }`}
                />

                <div className="relative flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 ${
                      isCyan
                        ? 'bg-[#36BFFA]/12 text-[#36BFFA]'
                        : 'bg-[#7C5CFC]/15 text-[#7C5CFC]'
                    }`}
                  >
                    {cert.id === 'cybersecurity-ibm' ? (
                      <ShieldCheck className="h-5 w-5" />
                    ) : (
                      <Award className="h-5 w-5" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          isCyan
                            ? 'border-[#36BFFA]/35 bg-[#36BFFA]/10 text-[#36BFFA]'
                            : 'border-[#7C5CFC]/35 bg-[#7C5CFC]/15 text-[#C4B5FD]'
                        }`}
                      >
                        {cert.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#A1A1AA]">
                        <Calendar className="h-3 w-3" />
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-[#F5F5F5]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">{cert.issuer}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
