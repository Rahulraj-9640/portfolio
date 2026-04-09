import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaDownload } from 'react-icons/fa';
import SectionWrapper from '../common/SectionWrapper';

export default function About({ about }) {
  return (
    <SectionWrapper id="about" className="bg-gray-50 dark:bg-gray-900/50">
      <div className="container-custom">
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>
        <p className="section-subtitle">
          Get to know the person behind the code
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Avatar / illustration */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 blur-2xl opacity-20 scale-110" />
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                {about?.avatar ? (
                  <Image src={about.avatar} alt={about.name} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full gradient-bg flex items-center justify-center">
                    <span className="text-8xl font-black text-white">
                      {(about?.name || 'RK').split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-900 rounded-2xl shadow-xl px-4 py-3 border border-gray-100 dark:border-gray-700"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400">Experience</p>
                <p className="text-lg font-black gradient-text">{about?.yearsOfExp || 2}+ Years</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {about?.title || 'Full Stack Developer'}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {about?.bio || "I'm a passionate Full Stack Developer with a love for building beautiful, performant web applications."}
              </p>
              {about?.bio2 && (
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mt-3">
                  {about.bio2}
                </p>
              )}
            </div>

            {/* Info grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {about?.location && (
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                  <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/30">
                    <FaMapMarkerAlt className="w-4 h-4 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{about.location}</p>
                  </div>
                </div>
              )}
              {about?.email && (
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                  <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/30">
                    <FaEnvelope className="w-4 h-4 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{about.email}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Projects Completed', value: `${about?.projectsDone || 20}+` },
                { label: 'Happy Clients',       value: `${about?.happyClients || 15}+` },
                { label: 'Years Experience',    value: `${about?.yearsOfExp || 2}+` },
              ].map(({ label, value }) => (
                <div key={label} className="text-center p-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm">
                  <div className="text-2xl font-black gradient-text">{value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-snug">{label}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 pt-2">
              {about?.resumeUrl && (
                <a href={about.resumeUrl} download className="btn-primary">
                  <FaDownload className="w-4 h-4" />
                  Download Resume
                </a>
              )}
              <a href="#contact" className="btn-outline">
                Let's Talk
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
