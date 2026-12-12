import { useState } from 'react';
import Link from 'next/link';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const NAV_LINKS = [
  { id: 'home',     label: 'Home' },
  { id: 'services', label: 'What I Build' },
  { id: 'projects', label: 'Projects' },
  { id: 'about',    label: 'About' },
  { id: 'contact',  label: 'Contact' },
];

// On the home page the links scroll in place; on other pages (blog) they go back to "/".
// Admin is intentionally not linked: open /admin/login directly.
export default function Navbar({ onTalk, onHome = false }) {
  const [open, setOpen] = useState(false);
  const href = (id) => (onHome ? `#${id}` : `/#${id}`);

  const talkClass =
    'inline-flex items-center min-h-[44px] px-5 rounded-full bg-white text-ink font-bold text-sm hover:bg-brand transition-colors';

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-8 pt-4 sm:pt-6 font-jakarta">
      <nav className="max-w-[1200px] mx-auto flex items-center justify-between gap-4 bg-ink rounded-full py-2.5 pl-6 sm:pl-7 pr-2.5 shadow-lg shadow-ink/10">
        <Link href="/" className="font-extrabold text-xl text-white">
          rahul<span className="text-brand">.</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a href={href(id)} className="px-3.5 py-2.5 text-stone-300 hover:text-brand transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {onTalk ? (
            <button type="button" onClick={onTalk} className={talkClass}>Let's Talk</button>
          ) : (
            <a href="/#contact" className={talkClass}>Let's Talk</a>
          )}
          <button
            type="button"
            className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-white hover:bg-white/10"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="lg:hidden max-w-[1200px] mx-auto mt-2 bg-ink rounded-3xl p-3 text-sm font-medium">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={href(id)}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-2xl text-stone-200 hover:bg-white/10"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
