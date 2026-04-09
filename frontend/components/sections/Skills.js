import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../common/SectionWrapper';

const CATEGORY_COLORS = {
  Frontend: 'from-blue-500 to-cyan-500',
  Backend:  'from-green-500 to-emerald-500',
  Database: 'from-orange-500 to-amber-500',
  DevOps:   'from-purple-500 to-violet-500',
  Mobile:   'from-pink-500 to-rose-500',
  Tools:    'from-gray-500 to-slate-500',
  Other:    'from-primary-500 to-accent-500',
};

function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="card p-4 hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800">
          <i className={`devicon-${skill.icon}-plain colored text-2xl`} title={skill.name} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{skill.name}</p>
          <p className="text-xs text-gray-400">{skill.proficiency}%</p>
        </div>
      </div>
      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${CATEGORY_COLORS[skill.category] || CATEGORY_COLORS.Other}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.proficiency}%` }}
          transition={{ duration: 1, delay: index * 0.05 + 0.3, ease: 'easeOut' }}
          viewport={{ once: true }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills({ grouped = {}, skills = [] }) {
  const categories = Object.keys(grouped);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skills
    : (grouped[activeCategory] || []);

  const tabs = ['All', ...categories];

  return (
    <SectionWrapper id="skills">
      <div className="container-custom">
        <h2 className="section-title">
          My <span className="gradient-text">Skills</span>
        </h2>
        <p className="section-subtitle">
          Technologies and tools I work with every day to build great products
        </p>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveCategory(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === tab
                  ? 'gradient-bg text-white shadow-lg shadow-primary-500/25'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {tab}
              <span className="ml-1.5 text-xs opacity-70">
                ({tab === 'All' ? skills.length : (grouped[tab]?.length || 0)})
              </span>
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {filteredSkills.map((skill, i) => (
            <SkillCard key={skill._id} skill={skill} index={i} />
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-16 text-gray-400">No skills in this category yet.</div>
        )}
      </div>
    </SectionWrapper>
  );
}
