import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiDownload, FiHeart } from 'react-icons/fi'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 dark:bg-dark-card border-t border-gray-100 dark:border-dark-border py-8 px-4">
      <div className="container-max mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-purple-500/30">
            A
          </div>
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Alhasan Abo Obaid
          </span>
        </div>

        {/* Credit */}
        <p className="text-xs text-gray-400 dark:text-gray-600 flex items-center gap-1">
          © {year} · Built with{' '}
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="inline-block text-purple-500"
          >
            <FiHeart size={11} />
          </motion.span>
          {' '}using React & Tailwind CSS
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-1">
          {[
            { icon: FiGithub, href: 'https://github.com/alhasan-s-aboobaid', label: 'GitHub' },
            { icon: FiLinkedin, href: 'https://linkedin.com/in/alhasan-abo-obaid-602501124', label: 'LinkedIn' },
            { icon: FiDownload, href: 'https://docs.google.com/document/d/1pjxjvLrtUdBckzBMPtV_8n7b_c73cpBE69G_Luqxj8Y/edit?tab=t.0#heading=h.cxxkes25b26', label: 'CV' },
          ].map(item => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href !== '#' ? '_blank' : undefined}
              rel={item.href !== '#' ? 'noopener noreferrer' : undefined}
              whileHover={{ scale: 1.1, y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg text-gray-400 dark:text-gray-600 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-500/10 transition-colors"
              title={item.label}
            >
              <item.icon size={15} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}

