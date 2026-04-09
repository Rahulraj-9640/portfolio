import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import { HiSearch } from 'react-icons/hi';
import SectionWrapper from '../common/SectionWrapper';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'Mobile', 'Open Source'];

function ProjectCard({ project, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="card group overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gradient-to-br from-primary-900 to-accent-900 overflow-hidden">
        {project.thumbnail ? (
          <Image src={project.thumbnail} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-5xl font-black text-white/20">{project.title.substring(0, 2).toUpperCase()}</div>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 backdrop-blur hover:bg-white/30 text-white transition-all"
              onClick={e => e.stopPropagation()}>
              <FaGithub className="w-5 h-5" />
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/20 backdrop-blur hover:bg-white/30 text-white transition-all"
              onClick={e => e.stopPropagation()}>
              <FaExternalLinkAlt className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {project.featured && (
            <span className="flex items-center gap-1 px-2 py-1 text-xs font-semibold bg-yellow-400 text-yellow-900 rounded-full">
              <FaStar className="w-3 h-3" /> Featured
            </span>
          )}
          <span className="px-2 py-1 text-xs font-medium bg-black/40 backdrop-blur text-white rounded-full">
            {project.category}
          </span>
        </div>

        {project.views > 0 && (
          <div className="absolute top-3 right-3 px-2 py-1 text-xs bg-black/40 backdrop-blur text-white rounded-full">
            {project.views} views
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack?.slice(0, 4).map(tech => (
            <span key={tech} className="tag text-xs">{tech}</span>
          ))}
          {project.techStack?.length > 4 && (
            <span className="tag text-xs">+{project.techStack.length - 4}</span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors font-medium">
              <FaGithub className="w-4 h-4" /> Code
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors font-medium">
              <FaExternalLinkAlt className="w-3.5 h-3.5" /> Live Demo
            </a>
          )}
          <span className={`ml-auto w-2 h-2 rounded-full ${
            project.status === 'completed' ? 'bg-green-400' :
            project.status === 'in-progress' ? 'bg-yellow-400' : 'bg-gray-400'
          }`} title={project.status} />
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ projects = [], total = 0 }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch]                 = useState('');

  const filtered = projects.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.techStack?.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCategory && matchSearch;
  });

  return (
    <SectionWrapper id="projects" className="bg-gray-50 dark:bg-gray-900/30">
      <div className="container-custom">
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle">
          A selection of real-world projects I've built — from concept to deployment
        </p>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search projects or tech..."
              className="input-field pl-10"
            />
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'gradient-bg text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <ProjectCard key={project._id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg font-medium">No projects found</p>
            <p className="text-sm mt-1">Try adjusting your search or filter</p>
          </div>
        )}

        {total > 6 && (
          <div className="text-center mt-10">
            <button className="btn-outline">View All {total} Projects</button>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
