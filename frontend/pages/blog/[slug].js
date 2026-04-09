import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FaClock, FaTag, FaArrowLeft, FaEye } from 'react-icons/fa';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { fetchBlog, fetchBlogs } from '../../utils/api';

export default function BlogPost({ post }) {
  if (!post) return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😢</div>
          <h1 className="text-2xl font-bold mb-2">Post Not Found</h1>
          <Link href="/blog" className="btn-primary mt-4">Back to Blog</Link>
        </div>
      </div>
      <Footer />
    </>
  );

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rahulkumar.dev';

  return (
    <>
      <Head>
        <title>{post.seo?.metaTitle || post.title} — Rahul Kumar Blog</title>
        <meta name="description" content={post.seo?.metaDescription || post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        {post.thumbnail && <meta property="og:image" content={post.thumbnail} />}
        <meta property="article:published_time" content={post.createdAt} />
        {post.tags?.map(t => <meta key={t} property="article:tag" content={t} />)}
      </Head>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-gray-950 pt-20">
        {/* Cover */}
        {post.thumbnail && (
          <div className="relative h-72 sm:h-96 w-full">
            <Image src={post.thumbnail} alt={post.title} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        )}

        <div className="container-custom max-w-3xl px-4 py-12">
          <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {/* Back */}
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 transition-colors mb-6">
              <FaArrowLeft className="w-3.5 h-3.5" /> Back to Blog
            </Link>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
              <span className="flex items-center gap-1"><FaClock className="w-3.5 h-3.5" /> {post.readTime} min read</span>
              <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              <span className="flex items-center gap-1"><FaEye className="w-3.5 h-3.5" /> {post.views} views</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-4 leading-tight">
              {post.title}
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">{post.excerpt}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8 pb-8 border-b border-gray-100 dark:border-gray-800">
              {post.tags?.map(t => (
                <span key={t} className="tag flex items-center gap-1"><FaTag className="w-3 h-3" />{t}</span>
              ))}
            </div>

            {/* Content */}
            <div className="prose-custom max-w-none prose dark:prose-invert">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {post.content}
              </ReactMarkdown>
            </div>
          </motion.article>
        </div>
      </main>
      <Footer />
    </>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const post = await fetchBlog(params.slug);
    return { props: { post } };
  } catch {
    return { props: { post: null } };
  }
}
