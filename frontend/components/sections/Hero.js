import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';
import { HiArrowDown } from 'react-icons/hi';

const ROLES = [
  'Full Stack Developer',
  'MERN Stack Expert',
  'Open Source Contributor',
  'Problem Solver',
];

export default function Hero({ about }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting]   = useState(false);

  // Typewriter effect
  useEffect(() => {
    const role = ROLES[roleIndex];
    let timeout;
    if (!deleting && displayed.length < role.length) {
      timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === role.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg">
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-primary-500 top-10 -left-32" />
      <div className="orb w-80 h-80 bg-accent-500 bottom-20 -right-20" />
      <div className="orb w-64 h-64 bg-blue-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 text-center">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">

          {/* Badge */}
          <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.h1 variants={item} className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight">
            Hi, I'm{' '}
            <span className="gradient-text">{about?.name || 'Rahul Kumar'}</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div variants={item} className="text-xl sm:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 font-medium h-10">
            I'm a{' '}
            <span className="text-primary-500 dark:text-primary-400 font-bold">
              {displayed}
              <span className="animate-pulse">|</span>
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p variants={item} className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400 text-base sm:text-lg leading-relaxed">
            {about?.tagline || 'Building scalable digital experiences with modern technologies. Passionate about clean code and great UX.'}
          </motion.p>

          {/* Stats */}
          <motion.div variants={item} className="flex justify-center gap-8 sm:gap-16 py-4">
            {[
              { label: 'Years Exp.', value: `${about?.yearsOfExp || 2}+` },
              { label: 'Projects',   value: `${about?.projectsDone || 20}+` },
              { label: 'Clients',    value: `${about?.happyClients || 15}+` },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-black gradient-text">{value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap justify-center gap-4 pt-2">
            <a href="#projects" className="btn-primary text-base px-8 py-3.5">
              View My Work
            </a>
            {about?.resumeUrl ? (
              <a href={about.resumeUrl} download className="btn-outline text-base px-8 py-3.5">
                <FaDownload className="w-4 h-4" />
                Resume
              </a>
            ) : (
              <a href="#contact" className="btn-outline text-base px-8 py-3.5">
                Contact Me
              </a>
            )}
          </motion.div>

          {/* Social */}
          <motion.div variants={item} className="flex justify-center gap-4 pt-2">
            {about?.social?.github && (
              <a href={about.social.github} target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary-500 hover:text-white transition-all duration-200 group">
                <FaGithub className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-white" />
              </a>
            )}
            {about?.social?.linkedin && (
              <a href={about.social.linkedin} target="_blank" rel="noopener noreferrer"
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-primary-500 hover:text-white transition-all duration-200 group">
                <FaLinkedin className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-white" />
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <HiArrowDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
