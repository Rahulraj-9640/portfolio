import { motion } from 'framer-motion';
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import SectionWrapper from '../common/SectionWrapper';

function formatDate(date) {
  if (!date) return 'Present';
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function ExperienceCard({ exp, index, isLeft }) {
  return (
    <div className={`flex gap-6 md:gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-start`}>
      {/* Timeline dot */}
      <div className="hidden md:flex flex-col items-center gap-2 flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: index * 0.15 }}
          viewport={{ once: true }}
          className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center shadow-lg shadow-primary-500/30 flex-shrink-0"
        >
          <FaBriefcase className="w-5 h-5 text-white" />
        </motion.div>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="card p-6 flex-1 hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{exp.role}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-primary-500 font-semibold">{exp.company}</span>
              <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                exp.type === 'Internship'
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  : exp.type === 'Freelance'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
              }`}>
                {exp.type}
              </span>
              {exp.current && (
                <span className="px-2 py-0.5 text-xs rounded-full font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Current
                </span>
              )}
            </div>
          </div>
          <div className="text-right text-sm text-gray-500 dark:text-gray-400 space-y-1">
            <div className="flex items-center gap-1 justify-end">
              <FaCalendarAlt className="w-3 h-3" />
              {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
            </div>
            {exp.location && (
              <div className="flex items-center gap-1 justify-end">
                <FaMapMarkerAlt className="w-3 h-3" />
                {exp.location}{exp.remote ? ' (Remote)' : ''}
              </div>
            )}
          </div>
        </div>

        {exp.description && (
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">{exp.description}</p>
        )}

        {exp.points?.length > 0 && (
          <ul className="space-y-2 mb-4">
            {exp.points.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        )}

        {exp.techStack?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-800">
            {exp.techStack.map(tech => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function Experience({ experiences = [] }) {
  return (
    <SectionWrapper id="experience">
      <div className="container-custom">
        <h2 className="section-title">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <p className="section-subtitle">
          My professional journey and internship experiences
        </p>

        {experiences.length === 0 ? (
          <div className="text-center py-16 text-gray-400">No experience listed yet.</div>
        ) : (
          <div className="relative max-w-4xl mx-auto space-y-8">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-transparent" />
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp._id} exp={exp} index={i} isLeft={i % 2 === 0} />
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
