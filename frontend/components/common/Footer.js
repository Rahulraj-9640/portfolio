import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const SOCIAL_LINKS = [
  { icon: FaGithub,   href: 'https://github.com/Rahulraj-9640/',      label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/rahul-ece/', label: 'LinkedIn' },
  { icon: FaTwitter,  href: 'https://x.com/RahulMa58591269',          label: 'X / Twitter' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/rahulraj-9640/',  label: 'LeetCode' },
];

export default function Footer() {
  return (
    <footer className="bg-cream text-ink font-jakarta">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 pb-10 flex flex-wrap items-center justify-between gap-4 text-sm text-ink-soft">
        <span className="font-extrabold text-lg text-ink">rahul<span className="text-brand">.</span></span>
        <ul className="flex items-center gap-2">
          {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center hover:bg-brand hover:text-ink transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            </li>
          ))}
        </ul>
        <span>© {new Date().getFullYear()} Rahul Kumar</span>
      </div>
    </footer>
  );
}
