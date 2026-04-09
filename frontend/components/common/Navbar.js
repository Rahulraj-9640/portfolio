// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { useTheme } from 'next-themes';
// import { motion, AnimatePresence } from 'framer-motion';
// import { HiMenuAlt3, HiX, HiSun, HiMoon } from 'react-icons/hi';

// const NAV_LINKS = [
//   { href: '#home',       label: 'Home' },
//   { href: '#about',      label: 'About' },
//   { href: '#skills',     label: 'Skills' },
//   { href: '#projects',   label: 'Projects' },
//   { href: '#experience', label: 'Experience' },
//   { href: '#education',  label: 'Education' },
//   { href: '#blog',       label: 'Blog' },
//   { href: '#contact',    label: 'Contact' },
// ];

// export default function Navbar() {
//   const [open, setOpen]           = useState(false);
//   const [scrolled, setScrolled]   = useState(false);
//   const [active, setActive]       = useState('home');
//   const { theme, setTheme, resolvedTheme } = useTheme();
//   const [mounted, setMounted]     = useState(false);

//   useEffect(() => { setMounted(true); }, []);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', onScroll);
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   // Highlight active section on scroll
//   useEffect(() => {
//     const sections = NAV_LINKS.map(l => l.href.slice(1));
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
//       },
//       { threshold: 0.4 }
//     );
//     sections.forEach(id => {
//       const el = document.getElementById(id);
//       if (el) observer.observe(el);
//     });
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <motion.header
//       initial={{ y: -80 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.5, ease: 'easeOut' }}
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         scrolled
//           ? 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-800/50'
//           : 'bg-transparent'
//       }`}
//     >
//       <nav className="container-custom flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
//         {/* Logo */}
//         <Link href="/" className="font-bold text-xl">
//           <span className="gradient-text">Rahul</span>
//           <span className="text-gray-900 dark:text-white">Kumar</span>
//         </Link>

//         {/* Desktop links */}
//         <ul className="hidden lg:flex items-center gap-1">
//           {NAV_LINKS.map(({ href, label }) => {
//             const id = href.slice(1);
//             return (
//               <li key={href}>
//                 <a
//                   href={href}
//                   className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
//                     active === id
//                       ? 'text-primary-500 dark:text-primary-400'
//                       : 'text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400'
//                   }`}
//                 >
//                   {active === id && (
//                     <motion.span
//                       layoutId="nav-pill"
//                       className="absolute inset-0 bg-primary-50 dark:bg-primary-900/30 rounded-lg"
//                     />
//                   )}
//                   <span className="relative">{label}</span>
//                 </a>
//               </li>
//             );
//           })}
//         </ul>

//         {/* Right side */}
//         <div className="flex items-center gap-3">
//           {/* Theme toggle */}
//           {mounted && (
//             <button
//               onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
//               className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//               aria-label="Toggle theme"
//             >
//               <AnimatePresence mode="wait">
//                 {resolvedTheme === 'dark' ? (
//                   <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
//                     <HiSun className="w-5 h-5 text-yellow-400" />
//                   </motion.span>
//                 ) : (
//                   <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
//                     <HiMoon className="w-5 h-5 text-primary-500" />
//                   </motion.span>
//                 )}
//               </AnimatePresence>
//             </button>
//           )}

//           <a href="#contact" className="hidden sm:inline-flex btn-primary text-sm py-2 px-4">
//             Hire Me
//           </a>

//           {/* Mobile hamburger */}
//           <button
//             className="lg:hidden p-2 rounded-xl bg-gray-100 dark:bg-gray-800"
//             onClick={() => setOpen(!open)}
//             aria-label="Toggle menu"
//           >
//             {open ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
//           </button>
//         </div>
//       </nav>

//       {/* Mobile menu */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3 }}
//             className="lg:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 overflow-hidden"
//           >
//             <ul className="px-4 py-4 space-y-1">
//               {NAV_LINKS.map(({ href, label }) => (
//                 <li key={href}>
//                   <a
//                     href={href}
//                     onClick={() => setOpen(false)}
//                     className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
//                       active === href.slice(1)
//                         ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-500'
//                         : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
//                     }`}
//                   >
//                     {label}
//                   </a>
//                 </li>
//               ))}
//               <li className="pt-2">
//                 <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full justify-center text-sm">
//                   Hire Me
//                 </a>
//               </li>
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.header>
//   );
// }



// Updated Navbar with Admin Login link and mobile menu integration
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX, HiSun, HiMoon, HiLockClosed } from 'react-icons/hi';

const NAV_LINKS = [
  { href: '#home',       label: 'Home' },
  { href: '#about',      label: 'About' },
  { href: '#skills',     label: 'Skills' },
  { href: '#projects',   label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#education',  label: 'Education' },
  { href: '#blog',       label: 'Blog' },
  { href: '#contact',    label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen]           = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState('home');
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted]     = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight active section on scroll
  useEffect(() => {
    const sections = NAV_LINKS.map(l => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { threshold: 0.4 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-800/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="font-bold text-xl">
          <span className="gradient-text">Rahul</span>
          <span className="text-gray-900 dark:text-white">Kumar</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const id = href.slice(1);
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    active === id
                      ? 'text-primary-500 dark:text-primary-400'
                      : 'text-gray-600 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400'
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary-50 dark:bg-primary-900/30 rounded-lg"
                    />
                  )}
                  <span className="relative">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {resolvedTheme === 'dark' ? (
                  <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <HiSun className="w-5 h-5 text-yellow-400" />
                  </motion.span>
                ) : (
                  <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <HiMoon className="w-5 h-5 text-primary-500" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )}

          <a href="#contact" className="hidden sm:inline-flex btn-primary text-sm py-2 px-4">
            Hire Me
          </a>

          {/* Admin Login shortcut */}
          <Link
            href="/admin/login"
            title="Admin Login"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200"
          >
            <HiLockClosed className="w-3.5 h-3.5" />
            Admin
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-xl bg-gray-100 dark:bg-gray-800"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 overflow-hidden"
          >
            <ul className="px-4 py-4 space-y-1">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active === href.slice(1)
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-500'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full justify-center text-sm">
                  Hire Me
                </a>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-primary-400 hover:text-primary-500 transition-all"
                >
                  <HiLockClosed className="w-4 h-4" />
                  Admin Login
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
