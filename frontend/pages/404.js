import Link from 'next/link';
import { motion } from 'framer-motion';
import Head from 'next/head';

export default function NotFound() {
  return (
    <>
      <Head><title>404 — Page Not Found</title></Head>
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-8xl font-black gradient-text mb-4">404</div>
          <h1 className="text-2xl font-bold text-white mb-3">Page Not Found</h1>
          <p className="text-gray-400 mb-8">Oops! The page you're looking for doesn't exist or has been moved.</p>
          <Link href="/" className="btn-primary">← Back to Home</Link>
        </motion.div>
      </div>
    </>
  );
}
