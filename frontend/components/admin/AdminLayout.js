import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiHome, HiCode, HiBriefcase, HiAcademicCap, HiChartBar,
  HiMail, HiPencil, HiUser, HiLogout, HiMenuAlt2, HiX, HiCog,
} from 'react-icons/hi';
import { FaLayerGroup } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import Head from 'next/head';

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard',  icon: HiHome },
  { href: '/admin/about',     label: 'About',       icon: HiUser },
  { href: '/admin/skills',    label: 'Skills',      icon: FaLayerGroup },
  { href: '/admin/projects',  label: 'Projects',    icon: HiCode },
  { href: '/admin/experience',label: 'Experience',  icon: HiBriefcase },
  { href: '/admin/education', label: 'Education',   icon: HiAcademicCap },
  { href: '/admin/blog',      label: 'Blog',        icon: HiPencil },
  { href: '/admin/messages',  label: 'Messages',    icon: HiMail },
  { href: '/admin/analytics', label: 'Analytics',   icon: HiChartBar },
];

function Sidebar({ open, onClose }) {
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        // animate={{ x: open ? 0 : '-100%' }}
        //errorSolution
        animate={{x: typeof window !== 'undefined' && window.innerWidth >= 1024 ? 0 : open ? 0 : '-100%'}}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed left-0 top-0 h-full w-64 z-40 bg-gray-900 border-r border-gray-800
          flex flex-col lg:translate-x-0 lg:static lg:z-auto`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <Link href="/admin/dashboard" className="font-bold text-lg">
              <span className="gradient-text">Portfolio</span>
              <span className="text-gray-300"> CMS</span>
            </Link>
            <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
              <HiX className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = router.pathname === href;
            return (
              <Link key={href} href={href} onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'gradient-bg text-white shadow-lg shadow-primary-500/20'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}>
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-800 mb-2">
            <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {user?.name?.[0] || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={logout}
            className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all">
            <HiLogout className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </motion.aside>
    </>
  );
}

export default function AdminLayout({ children, title = 'Admin' }) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace('/admin/login');
    }
  }, [isAuthenticated, loading, router]);

  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full gradient-bg animate-pulse" />
          <p className="text-gray-400 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{title} — Admin Panel</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <div className="flex h-screen bg-gray-950 overflow-hidden">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top bar */}
          <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center gap-4 px-6 flex-shrink-0">
            <button
              className="lg:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
              onClick={() => setSidebarOpen(true)}
            >
              <HiMenuAlt2 className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-white flex-1">{title}</h1>
            <Link href="/" target="_blank"
              className="text-xs text-gray-400 hover:text-primary-400 transition-colors px-3 py-1.5 rounded-lg border border-gray-700 hover:border-primary-500">
              View Site ↗
            </Link>
          </header>

          {/* Content */}
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
