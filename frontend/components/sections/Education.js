import { motion } from 'framer-motion';
import { FaGraduationCap, FaMapMarkerAlt, FaTrophy } from 'react-icons/fa';
import SectionWrapper from '../common/SectionWrapper';

function formatDate(date) {
  if (!date) return 'Present';
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function Education({ education = [] }) {
  return (
    <SectionWrapper id="education" className="bg-gray-50 dark:bg-gray-900/30">
      <div className="container-custom">
        <h2 className="section-title">
          <span className="gradient-text">Education</span>
        </h2>
        <p className="section-subtitle">
          My academic background and qualifications
        </p>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu._id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card p-6 hover:shadow-xl hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300"
            >
              <div className="flex gap-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl gradient-bg flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/20">
                  <FaGraduationCap className="w-5 h-5 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-primary-500 font-semibold">{edu.field}</p>
                      <p className="text-gray-600 dark:text-gray-400 font-medium">{edu.institution}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(edu.startDate)} — {edu.current ? 'Present' : formatDate(edu.endDate)}
                      </p>
                      {edu.grade && (
                        <p className="text-sm font-bold gradient-text">{edu.grade}</p>
                      )}
                      {edu.location && (
                        <p className="text-xs text-gray-400 flex items-center gap-1 justify-end">
                          <FaMapMarkerAlt className="w-3 h-3" /> {edu.location}
                        </p>
                      )}
                    </div>
                  </div>

                  {edu.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                      {edu.description}
                    </p>
                  )}

                  {edu.achievements?.length > 0 && (
                    <div className="space-y-1.5">
                      {edu.achievements.map((ach, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <FaTrophy className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0" />
                          {ach}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {education.length === 0 && (
            <div className="text-center py-16 text-gray-400">No education listed yet.</div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
