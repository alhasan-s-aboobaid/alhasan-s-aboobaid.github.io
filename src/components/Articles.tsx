import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiExternalLink, FiCalendar, FiBookOpen } from 'react-icons/fi'
import { articles } from '../data'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function Articles() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="articles" className="section-padding bg-gray-50 dark:bg-dark-card relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute -right-40 bottom-1/3 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="container-max mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 mb-4">
            Research
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Publications &{' '}
            <span className="bg-gradient-to-r from-purple-700 to-purple-400 bg-clip-text text-transparent">
              Articles
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Academic research and publications in Software Defined Networks and computer science.
          </p>
        </motion.div>

        {/* Publication cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto"
        >
          {articles.map((article, idx) => (
            <motion.div
              key={article.id}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative bg-white dark:bg-dark-bg border border-gray-100 dark:border-dark-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-200 dark:hover:border-purple-500/30 transition-all duration-300 flex flex-col"
            >
              {/* Top accent */}
              <div className="h-1 w-full bg-gradient-to-r from-purple-700 to-purple-400" />

              <div className="p-6 flex flex-col flex-1">
                {/* Index badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/15 flex items-center justify-center flex-shrink-0">
                    <FiBookOpen size={18} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-4xl font-black text-gray-100 dark:text-white/5 select-none leading-none">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug mb-2">
                  {article.title}
                </h3>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-purple-600 dark:text-purple-400 font-semibold bg-purple-50 dark:bg-purple-500/10 px-2.5 py-1 rounded-full">
                    <FiBookOpen size={11} />
                    {article.publisher}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <FiCalendar size={11} />
                    {article.date}
                  </span>
                </div>

                {/* Abstract */}
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1 mb-6">
                  {article.abstract}
                </p>

                {/* Link */}
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors group/link"
                >
                  <FiExternalLink size={14} />
                  View Publication
                  <span className="opacity-0 group-hover/link:opacity-100 transition-opacity">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education timeline teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 max-w-3xl mx-auto"
        >
          <h3 className="text-center text-lg font-bold text-gray-700 dark:text-gray-200 mb-8">
            Academic Background
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-purple-500 via-purple-400 to-purple-300/30" />

            {[
              {
                degree: 'Ph.D. Student — Software Defined Networks',
                institution: 'Tishreen University',
                period: '2020 – Present',
                icon: '🎓',
              },
              {
                degree: 'Master of Science — Systems & Computer Networks Engineering',
                institution: 'Tishreen University',
                period: '2016 – 2019',
                icon: '📜',
              },
              {
                degree: 'Bachelor of Science — Systems & Computer Networks Engineering',
                institution: 'Tishreen University',
                period: '2008 – 2014',
                icon: '🏛️',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                className="relative flex gap-5 mb-6 last:mb-0"
              >
                <div className="w-10 h-10 rounded-full bg-white dark:bg-dark-bg border-2 border-purple-400 flex items-center justify-center text-base flex-shrink-0 z-10 shadow-md shadow-purple-500/20">
                  {item.icon}
                </div>
                <div className="pt-1.5 pb-2">
                  <p className="font-semibold text-gray-800 dark:text-gray-100 text-sm leading-snug">
                    {item.degree}
                  </p>
                  <p className="text-purple-600 dark:text-purple-400 text-xs font-medium mt-0.5">
                    {item.institution}
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{item.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
