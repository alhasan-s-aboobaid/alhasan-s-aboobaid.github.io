import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiLinkedin, FiDownload, FiMapPin, FiBriefcase } from 'react-icons/fi'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

const socialItems = [
  {
    icon: FiGithub,
    label: 'GitHub',
    handle: '@alhasan-s-aboobaid',
    href: 'https://github.com/alhasan-s-aboobaid',
    color: 'hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    handle: 'Alhasan Abo Obaid',
    href: 'https://linkedin.com/in/alhasan-abo-obaid-602501124',
    color: 'hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-500/30 hover:bg-blue-50 dark:hover:bg-blue-500/10',
  },
  {
    icon: FiDownload,
    label: 'Download CV',
    handle: 'Resume / Portfolio',
    href: 'https://docs.google.com/document/d/1pjxjvLrtUdBckzBMPtV_8n7b_c73cpBE69G_Luqxj8Y/edit?tab=t.0#heading=h.cxxkes25b26',
    color: 'hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-500/30 hover:bg-purple-50 dark:hover:bg-purple-500/10',
  },
]

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="section-padding bg-white dark:bg-dark-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300 mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-3">
            Contact{' '}
            <span className="bg-gradient-to-r from-purple-700 to-purple-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Interested in working together or have a question? Reach out through any of the channels below.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
          >
            {/* Left: Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="bg-gray-50 dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 dark:text-white text-base mb-4">
                  Current Status
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <FiBriefcase size={16} className="text-purple-500 flex-shrink-0" />
                    <span>
                      Back End Developer at{' '}
                      <strong className="text-gray-800 dark:text-gray-200">Maids.cc</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <FiMapPin size={16} className="text-purple-500 flex-shrink-0" />
                    <span>Syria</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    </span>
                    <span className="text-green-600 dark:text-green-400 font-medium">
                      Open to new opportunities
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-700 to-purple-500 rounded-2xl p-6 text-white shadow-lg shadow-purple-500/25">
                <h3 className="font-bold text-base mb-2">Let's build something great</h3>
                <p className="text-purple-100 text-sm leading-relaxed">
                  With 10+ years in mobile and backend development, I bring experience, precision,
                  and passion to every project.
                </p>
              </div>
            </motion.div>

            {/* Right: Social links */}
            <motion.div variants={itemVariants} className="space-y-3">
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4">
                Connect with me
              </p>
              {socialItems.map(item => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href !== '#' ? '_blank' : undefined}
                  rel={item.href !== '#' ? 'noopener noreferrer' : undefined}
                  whileHover={{ x: 4, transition: { duration: 0.15 } }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-dark-border bg-white dark:bg-dark-card text-gray-600 dark:text-gray-400 transition-all duration-200 group ${item.color}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-white/[0.08] flex items-center justify-center group-hover:bg-gray-200 dark:group-hover:bg-white/20 transition-colors flex-shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">
                      {item.label}
                    </p>
                    <p className="text-xs mt-0.5 opacity-70">{item.handle}</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-lg">
                    →
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

