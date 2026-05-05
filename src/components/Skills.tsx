import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skillCategories } from '../data'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="section-padding bg-gray-50 dark:bg-dark-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="container-max mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 mb-4">
            Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Skills &{' '}
            <span className="bg-gradient-to-r from-purple-700 to-purple-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Over a decade of experience across mobile, backend, and AI domains — delivering clean,
            maintainable, and scalable solutions.
          </p>
        </motion.div>

        {/* Skill cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {skillCategories.map(category => (
            <motion.div
              key={category.id}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative bg-white dark:bg-dark-bg border border-gray-100 dark:border-dark-border rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-200 dark:hover:border-purple-500/30 transition-all duration-300"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/5 group-hover:to-purple-400/5 transition-all duration-300" />

              <div className="relative z-10">
                {/* Icon + title */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/15 flex items-center justify-center text-xl flex-shrink-0">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill tags */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  className="flex flex-wrap gap-2"
                >
                  {category.skills.map(skill => (
                    <motion.span
                      key={skill.name}
                      variants={tagVariants}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-white/[0.08] text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10 hover:bg-purple-50 dark:hover:bg-purple-500/15 hover:text-purple-700 dark:hover:text-purple-300 hover:border-purple-200 dark:hover:border-purple-500/30 transition-all cursor-default"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-purple-700 to-purple-500 text-white flex flex-wrap justify-around gap-6 text-center shadow-lg shadow-purple-500/20"
        >
          {[
            { value: '10+', label: 'Years of Experience' },
            { value: '4', label: 'Tech Domains' },
            { value: '25+', label: 'Projects Shipped' },
            { value: 'PhD', label: 'Researcher' },
          ].map(item => (
            <div key={item.label}>
              <div className="text-2xl font-extrabold">{item.value}</div>
              <div className="text-purple-200 text-sm mt-0.5">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
