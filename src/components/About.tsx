import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolio';
import {
  Reveal,
  SectionHeader,
  staggerContainerVariants,
  staggerItemVariants,
} from './MotionPrimitives';

const CARD_ICONS = [GraduationCap, Sparkles, MapPin];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader eyebrow="About Me" title={ABOUT_CONTENT.title} />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Bio */}
          <Reveal className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#11141C]/65 p-7 backdrop-blur-md sm:p-9">
              <div className="space-y-5 text-base leading-relaxed text-[#A1A1AA] sm:text-[1.08rem] sm:leading-8">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-[#E4E4E7]' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5 border-t border-white/10 pt-6">
                {[
                  'Python Engineering',
                  'Full Stack Web',
                  'AI & Machine Learning',
                  'Data Analytics',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-[#090B10]/80 px-3.5 py-1.5 text-xs font-medium text-[#A1A1AA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Three Highlight Cards */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1"
          >
            {ABOUT_CONTENT.cards.map((card, idx) => {
              const Icon = CARD_ICONS[idx] ?? Sparkles;
              const isCyan = idx === 1;
              return (
                <motion.div
                  key={card.label}
                  variants={staggerItemVariants}
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#11141C]/80 p-5 transition-colors duration-300 hover:border-[#7C5CFC]/45 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                      isCyan ? 'bg-[#36BFFA]/15 opacity-40' : 'bg-[#7C5CFC]/15 opacity-40'
                    }`}
                  />
                  <div className="relative flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 ${
                        isCyan
                          ? 'bg-[#36BFFA]/10 text-[#36BFFA]'
                          : 'bg-[#7C5CFC]/15 text-[#7C5CFC]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#A1A1AA] uppercase">
                        {card.label}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F5]">
                        {card.value}
                      </h3>
                      <p className="mt-1 text-xs text-[#A1A1AA]">{card.detail}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
