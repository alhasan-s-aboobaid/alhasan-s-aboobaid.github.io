import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub, FiStar } from 'react-icons/fi'
import { projects, type Project } from '../data'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

function ProjectCard({ project }: { project: Project }) {
  const isGithub = project.type === 'opensource'

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group relative bg-white dark:bg-dark-bg border border-gray-100 dark:border-dark-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-200 dark:hover:border-purple-500/30 transition-all duration-300 flex flex-col"
    >
      {/* Card top accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-purple-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-500/15 flex items-center justify-center flex-shrink-0">
              {isGithub ? (
                <FiGithub size={16} className="text-purple-600 dark:text-purple-400" />
              ) : (
                <span className="text-base">🚀</span>
              )}
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight">
              {project.title}
            </h3>
          </div>
          {typeof project.stars === 'number' && (
            <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold flex-shrink-0">
              <FiStar size={12} />
              {project.stars}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-white/[0.08] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link */}
        {project.link !== '#' ? (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 2 }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors group/link"
          >
            {isGithub ? <FiGithub size={14} /> : <FiExternalLink size={14} />}
            {project.linkLabel}
            <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">→</span>
          </motion.a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-400 dark:text-gray-600 cursor-default">
            <FiExternalLink size={14} />
            {project.linkLabel}
          </span>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeTab, setActiveTab] = useState<'professional' | 'opensource'>('professional')

  const filtered = projects.filter(p => p.type === activeTab)

  return (
    <section id="projects" className="section-padding bg-white dark:bg-dark-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute -left-40 top-1/3 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="container-max mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Featured{' '}
            <span className="bg-gradient-to-r from-purple-700 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A selection of professional apps serving thousands of users and open-source work on GitHub.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex p-1 rounded-xl bg-gray-100 dark:bg-white/[0.08] border border-gray-200 dark:border-white/10">
            {(['professional', 'opensource'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab
                    ? 'text-white'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeProjectTab"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-700 to-purple-500 shadow-md shadow-purple-500/30"
                    transition={{ type: 'spring', duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">
                  {tab === 'professional' ? '🚀 Professional' : '⭐ Open Source'}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/alhasan-s-aboobaid"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 dark:border-white/15 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:border-purple-300 dark:hover:border-purple-500/50 hover:bg-purple-50 dark:hover:bg-purple-500/10 hover:text-purple-700 dark:hover:text-purple-400 transition-all"
          >
            <FiGithub size={16} />
            View all repos on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
