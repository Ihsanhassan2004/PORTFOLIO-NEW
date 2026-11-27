import { Mail, Phone } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './TechIcons';

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#090B10]/95 py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="inline-flex items-center font-display text-2xl font-bold tracking-tight text-[#F5F5F5]"
            >
              IH
              <span className="bg-gradient-to-tr from-[#7C5CFC] to-[#36BFFA] bg-clip-text text-transparent">
                .
              </span>
            </a>
            <h3 className="mt-3 font-display text-lg font-semibold text-[#F5F5F5]">
              {PERSONAL_INFO.name}
            </h3>
            <p className="mt-1 text-sm text-[#A1A1AA]">{PERSONAL_INFO.footerTagline}</p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-[#A1A1AA]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="transition-colors hover:text-[#F5F5F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {[
              {
                href: PERSONAL_INFO.github,
                label: 'GitHub',
                icon: GithubIcon,
                external: true,
              },
              {
                href: PERSONAL_INFO.linkedin,
                label: 'LinkedIn',
                icon: LinkedinIcon,
                external: true,
              },
              {
                href: `mailto:${PERSONAL_INFO.email}`,
                label: 'Email',
                icon: Mail,
                external: false,
              },
              {
                href: PERSONAL_INFO.phoneHref,
                label: 'Phone',
                icon: Phone,
                external: false,
              },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11141C] text-[#A1A1AA] transition-all hover:-translate-y-0.5 hover:border-[#36BFFA]/50 hover:text-[#F5F5F5]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>{PERSONAL_INFO.copyright}</p>
          <p>{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
