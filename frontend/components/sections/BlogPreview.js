import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaClock, FaTag } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import SectionWrapper from '../common/SectionWrapper';

function BlogCard({ post, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Link href={`/blog/${post.slug}`} className="card group overflow-hidden block hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-1">
        {/* Thumbnail */}
        <div className="relative h-48 bg-gradient-to-br from-primary-900 to-accent-900 overflow-hidden">
          {post.thumbnail ? (
            <Image src={post.thumbnail} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-6xl font-black text-white/10">{post.title.substring(0, 2).toUpperCase()}</span>
            </div>
          )}
          {post.featured && (
            <div className="absolute top-3 left-3 px-2 py-1 text-xs font-semibold bg-primary-500 text-white rounded-full">
              Featured
            </div>
          )}
        </div>

        <div className="p-5 space-y-3">
          {/* Meta */}
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <FaClock className="w-3 h-3" /> {post.readTime || 5} min read
            </span>
            <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>

          <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors line-clamp-2 leading-snug">
            {post.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.tags?.slice(0, 3).map(tag => (
              <span key={tag} className="flex items-center gap-1 tag">
                <FaTag className="w-2.5 h-2.5" /> {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-primary-500 text-sm font-medium group-hover:gap-3 transition-all pt-1">
            Read article <HiArrowRight className="w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function BlogPreview({ blogs = [] }) {
  if (blogs.length === 0) return null;

  return (
    <SectionWrapper id="blog">
      <div className="container-custom">
        <h2 className="section-title">
          Latest <span className="gradient-text">Articles</span>
        </h2>
        <p className="section-subtitle">
          Thoughts on web development, technology, and software engineering
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {blogs.slice(0, 3).map((post, i) => (
            <BlogCard key={post._id} post={post} index={i} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog" className="btn-outline">
            View All Articles <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
