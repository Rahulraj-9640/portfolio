import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaClock, FaTag, FaSearch } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { fetchBlogs } from '../../utils/api';

export default function BlogPage({ blogs = [], total = 0 }) {
  const [search, setSearch] = useState('');

  const filtered = blogs.filter(b =>
    !search ||
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.excerpt?.toLowerCase().includes(search.toLowerCase()) ||
    b.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Head>
        <title>Blog — Rahul Kumar</title>
        <meta name="description" content="Articles on full stack development, React, Node.js, and software engineering by Rahul Kumar." />
      </Head>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-gray-950">
        {/* Header */}
        <section className="pt-28 pb-16 px-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
          <div className="container-custom text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-5xl font-black mb-4">
              My <span className="gradient-text">Blog</span>
            </motion.h1>
            <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto mb-8">
              Thoughts, tutorials, and insights on web development and technology
            </p>
            <div className="relative max-w-md mx-auto">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search articles..." className="input-field pl-11"
              />
            </div>
          </div>
        </section>

        {/* Posts */}
        <section className="section-padding">
          <div className="container-custom">
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <div className="text-5xl mb-4">📝</div>
                <p className="text-lg font-medium">No articles found</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((post, i) => (
                  <motion.div key={post._id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                    <Link href={`/blog/${post.slug}`} className="card group overflow-hidden block hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-1">
                      <div className="relative h-48 bg-gradient-to-br from-primary-900 to-accent-900 overflow-hidden">
                        {post.thumbnail
                          ? <Image src={post.thumbnail} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                          : <div className="w-full h-full flex items-center justify-center text-white/10 text-6xl font-black">{post.title.slice(0,2).toUpperCase()}</div>
                        }
                      </div>
                      <div className="p-5 space-y-3">
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1"><FaClock className="w-3 h-3" /> {post.readTime} min read</span>
                          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h2 className="font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors line-clamp-2">{post.title}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{post.excerpt}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {post.tags?.slice(0,3).map(t => (
                            <span key={t} className="tag flex items-center gap-1"><FaTag className="w-2.5 h-2.5" />{t}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 text-primary-500 text-sm font-medium group-hover:gap-3 transition-all">
                          Read more <HiArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export async function getServerSideProps() {
  try {
    const data = await fetchBlogs({ limit: 50, published: 'true' });
    return { props: { blogs: data.data || [], total: data.total || 0 } };
  } catch {
    return { props: { blogs: [], total: 0 } };
  }
}
