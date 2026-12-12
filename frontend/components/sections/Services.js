import { useState } from 'react';

const SERVICES = [
  {
    title: 'Full-Stack Web Apps',
    desc: 'Complete products from idea to deploy: React front end, Node/Express API, MongoDB data layer, auth and hosting.',
    tech: 'React · Node.js · Express · MongoDB',
  },
  {
    title: 'REST APIs & Backend',
    desc: 'Clean, documented APIs with validation, JWT auth, rate limiting and file uploads.',
    tech: 'Node.js · Express · JWT · Cloudinary',
  },
  {
    title: 'Responsive Front Ends',
    desc: 'Fast, accessible interfaces that work on every screen size.',
    tech: 'React · Next.js · Tailwind CSS',
  },
  {
    title: 'Admin Dashboards',
    desc: 'Panels to manage content, orders and users, with charts and analytics.',
    tech: 'React · Charts · REST APIs',
  },
  {
    title: 'Database Design',
    desc: 'Schemas and queries that stay fast as data grows.',
    tech: 'MongoDB · PostgreSQL · Redis',
  },
];

export function SectionLabel({ children, dark = false }) {
  return (
    <p className={`text-sm font-semibold ${dark ? 'text-stone-400' : 'text-ink-soft'}`}>
      <span className="text-brand">●</span> {children}
    </p>
  );
}

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="max-w-[1100px] mx-auto px-5 sm:px-8 pt-24 sm:pt-28 scroll-mt-24">
      <div className="flex flex-wrap justify-between items-end gap-5 mb-9">
        <div>
          <SectionLabel>What I do</SectionLabel>
          <h2 className="mt-2 text-4xl sm:text-[44px] font-extrabold tracking-tight">
            What I <span className="text-brand">Build</span>
          </h2>
        </div>
        <a href="#projects" className="inline-flex items-center min-h-[44px] px-5 rounded-full border-[1.5px] border-ink font-bold text-sm hover:bg-ink hover:text-white transition-colors">
          See projects →
        </a>
      </div>

      <ul className="flex flex-col gap-3">
        {SERVICES.map((s, i) => {
          const isOpen = open === i;
          const num = String(i + 1).padStart(2, '0');
          return (
            <li key={s.title}>
              <div className={isOpen ? 'bg-ink text-white rounded-3xl px-5 sm:px-7 py-6' : ''}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`w-full grid grid-cols-[44px_1fr_44px] sm:grid-cols-[80px_1fr_44px] items-center gap-4 text-left ${
                    isOpen ? '' : 'bg-white border border-cream-line rounded-full py-4 pl-6 sm:pl-7 pr-5 hover:border-ink transition-colors'
                  }`}
                >
                  <span className={`text-sm ${isOpen ? 'text-stone-400' : 'text-ink-muted'}`}>{num}</span>
                  <span className={`font-bold ${isOpen ? 'text-2xl' : 'text-lg sm:text-xl'}`}>{s.title}</span>
                  <span className="w-10 h-10 rounded-full bg-brand text-ink flex items-center justify-center font-extrabold" aria-hidden="true">
                    {isOpen ? '↘' : '↗'}
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-4 sm:pl-24">
                    <p className="text-[15px] leading-relaxed text-stone-300 max-w-2xl">{s.desc}</p>
                    <p className="mt-3.5 text-[13px] font-semibold text-brand">{s.tech}</p>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
