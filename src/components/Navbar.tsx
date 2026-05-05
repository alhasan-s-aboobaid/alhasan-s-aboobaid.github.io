import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiDownload, FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import { navTabs } from '../data'

interface NavbarProps {
  activeSection: string
}

export default function Navbar({ activeSection }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const indicatorRef = useRef<HTMLDivElement>(null)
  const tabsRef = useRef<Record<string, HTMLButtonElement | null>>({})
  const { scrollY } = useScroll()

  const navOpacity = useTransform(scrollY, [0, 80], [0.85, 1])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const activeTab = tabsRef.current[activeSection]
    const indicator = indicatorRef.current
    if (activeTab && indicator) {
      const rect = activeTab.getBoundingClientRect()
      const parentRect = activeTab.parentElement!.getBoundingClientRect()
      indicator.style.width = `${rect.width}px`
      indicator.style.left = `${rect.left - parentRect.left}px`
    }
  }, [activeSection])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <motion.header
      style={{ opacity: navOpacity }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' as const }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass border-b border-purple-500/20 shadow-lg shadow-purple-900/10 bg-white/[0.08]0 dark:bg-dark-bg/80'
          : 'bg-transparent'
      }`}
    >
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>
          {/* Logo */}
          <motion.button
            onClick={() => scrollToSection('home')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-purple-400 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-purple-500/30">
              A
            </div>
            <span className="font-semibold text-sm text-gray-800 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              Alhasan
            </span>
          </motion.button>

          {/* Desktop Nav tabs */}
          <nav className="hidden md:flex items-center relative">
            {/* Animated indicator */}
            <div
              ref={indicatorRef}
              className="absolute bottom-0 h-0.5 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full transition-all duration-300 ease-out"
            />
            {navTabs.map(tab => (
              <button
                key={tab.id}
                ref={el => { tabsRef.current[tab.id] = el }}
                onClick={() => scrollToSection(tab.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeSection === tab.id
                    ? 'text-purple-600 dark:text-purple-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right side: social icons + theme toggle */}
          <div className="flex items-center gap-1">
            {/* Social icons (desktop) */}
            <div className="hidden sm:flex items-center gap-1">
              <motion.a
                href="https://github.com/alhasan-s-aboobaid"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                title="GitHub"
              >
                <FiGithub size={18} />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/alhasan-abo-obaid-602501124"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                title="LinkedIn"
              >
                <FiLinkedin size={18} />
              </motion.a>
              <motion.a
                href="https://docs.google.com/document/d/1pjxjvLrtUdBckzBMPtV_8n7b_c73cpBE69G_Luqxj8Y/edit?tab=t.0#heading=h.cxxkes25b26" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                title="Download CV"
              >
                <FiDownload size={18} />
              </motion.a>

              <div className="w-px h-4 bg-gray-200 dark:bg-white/10 mx-1" />
            </div>

            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 rounded-lg bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors overflow-hidden"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    <FiSun size={17} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    <FiMoon size={17} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(prev => !prev)}
              className="md:hidden ml-1 p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' as const }}
            className="md:hidden overflow-hidden glass border-t border-gray-200 dark:border-white/10 bg-white/95 dark:bg-dark-bg/95"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navTabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === tab.id
                      ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-white/10 mt-1">
                <a href="https://github.com/alhasan-s-aboobaid" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <FiGithub size={18} />
                </a>
                <a href="https://linkedin.com/in/alhasan-abo-obaid-602501124" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <FiLinkedin size={18} />
                </a>
                <a href="https://docs.google.com/document/d/1pjxjvLrtUdBckzBMPtV_8n7b_c73cpBE69G_Luqxj8Y/edit?tab=t.0#heading=h.cxxkes25b26" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                  <FiDownload size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

