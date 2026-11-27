import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { EASE_PREMIUM, SectionHeader } from './MotionPrimitives';
import { TechBadgeIcon } from './TechIcons';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  'ai-data': BrainCircuit,
  'bi-tools': BarChart3,
  'dev-tools': Terminal,
};

const BRAND_ICON_SET = new Set([
  'python',
  'react.js',
  'javascript',
  'typescript',
  'flask',
  'sql',
  'mysql',
  'sqlite',
  'dbms',
  'database design',
  'angular',
  'tailwind css',
  'git',
  'github',
  'html5',
  'css3',
]);

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools, Stacks & Capabilities"
          description="A structured toolkit spanning full-stack web engineering, relational databases, analytics pipelines, and applied AI."
        />

        {/* Animated Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {[
            { id: 'all', label: 'All Categories' },
            ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.title })),
          ].map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'text-[#F5F5F5]'
                    : 'border border-white/10 bg-[#11141C]/60 text-[#A1A1AA] hover:border-white/20 hover:text-[#F5F5F5]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skillFilterActive"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#7C5CFC]/60 bg-gradient-to-r from-[#7C5CFC]/25 to-[#36BFFA]/20"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Categorized Cards Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1
              ? 'max-w-3xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              const isCyan = category.accent === 'cyan';

              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.42,
                    delay: selectedCategory === 'all' ? index * 0.04 : 0,
                    ease: EASE_PREMIUM,
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#11141C]/80 p-6 backdrop-blur-md transition-colors duration-300 hover:border-[#7C5CFC]/45 sm:p-7"
                >
                  {/* Subtle Corner Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-90 ${
                      isCyan ? 'bg-[#36BFFA]/15 opacity-30' : 'bg-[#7C5CFC]/18 opacity-30'
                    }`}
                  />

                  <div>
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 ${
                            isCyan
                              ? 'bg-[#36BFFA]/12 text-[#36BFFA]'
                              : 'bg-[#7C5CFC]/15 text-[#7C5CFC]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
                            {category.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#A1A1AA]">
                            {category.items.length} technologies
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mb-5 text-xs leading-relaxed text-[#A1A1AA]">
                      {category.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => {
                        const hasBrandIcon = BRAND_ICON_SET.has(skill.toLowerCase());
                        return (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#090B10]/85 px-3 py-1.5 text-xs font-medium text-[#E4E4E7] transition-all duration-200 hover:border-[#36BFFA]/45 hover:bg-[#11141C] hover:text-white"
                          >
                            {hasBrandIcon ? (
                              <TechBadgeIcon name={skill} className="h-3.5 w-3.5 shrink-0" />
                            ) : (
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isCyan ? 'bg-[#36BFFA]' : 'bg-[#7C5CFC]'
                                }`}
                              />
                            )}
                            <span>{skill}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
