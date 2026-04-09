import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const SOCIAL_LINKS = [
  { icon: FaGithub,   href: 'https://github.com/Rahulraj-9640/',          label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/rahul-ece/',     label: 'LinkedIn' },
  { icon: FaTwitter,  href: 'https://x.com/RahulMa58591269',         label: 'Twitter' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/rahulraj-9640/',        label: 'LeetCode' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 px-4">
      <div className="container-custom">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div className="text-2xl font-bold">
            <span className="gradient-text">Rahul</span>
            <span className="text-white">Kumar</span>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            {['Home','About','Skills','Projects','Experience','Blog','Contact'].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-primary-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-lg bg-gray-800 hover:bg-primary-500/20 hover:text-primary-400 transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gray-800" />

          {/* Copyright */}
          <p className="text-sm flex items-center gap-1.5">
            Made with <FaHeart className="text-red-500 w-3.5 h-3.5" /> by{' '}
            <span className="text-white font-medium">Rahul Kumar</span> &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
