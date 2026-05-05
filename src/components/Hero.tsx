import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload } from 'react-icons/fi'

const roles = [
  'Mobile Developer',
  'Flutter Expert',
  'Backend Engineer',
  'Android Developer',
  'PhD Researcher',
]

function useTypewriter(texts: string[], speed = 80, pause = 2000) {
  const [displayed, setDisplayed] = useState('')
  const [textIdx, setTextIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = texts[textIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(i => i + 1), speed)
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(i => i - 1), speed / 2)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setTextIdx(i => (i + 1) % texts.length)
    }

    setDisplayed(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, textIdx, texts, speed, pause])

  return displayed
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function Hero() {
  const role = useTypewriter(roles)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-dark-bg"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-600/[0.08] dark:bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-purple-400/[0.06] dark:bg-purple-400/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#7c3aed 1px, transparent 1px), linear-gradient(90deg, #7c3aed 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container-max mx-auto section-padding pt-24 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">

          {/* ── Left: Text content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 max-w-xl"
          >
            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-500 dark:text-gray-400 font-medium mb-2"
            >
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-4"
            >
              <span className="text-gray-900 dark:text-white">Alhasan</span>
              <br />
              <span className="bg-gradient-to-r from-purple-700 via-purple-500 to-purple-400 bg-clip-text text-transparent">
                Abo Obaid
              </span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 mb-6 h-8"
            >
              <span className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-gray-300">
                {role}
              </span>
              <span className="w-0.5 h-6 bg-purple-500 animate-pulse" />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-10"
            >
              Computer Networks Engineer and seasoned mobile & backend developer with{' '}
              <strong className="text-gray-800 dark:text-gray-200">10+ years</strong> of experience.
              Specialising in Flutter, Android, AI-powered search pipelines, and scalable backend
              systems. Currently at{' '}
              <strong className="text-purple-600 dark:text-purple-400">Maids.cc</strong> and pursuing
              a PhD in Software Defined Networks.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-14">
              <motion.button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-700 to-purple-500 text-white font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-shadow"
              >
                View Projects
                <FiArrowRight size={17} />
              </motion.button>
              <motion.a
                href="https://docs.google.com/document/d/1pjxjvLrtUdBckzBMPtV_8n7b_c73cpBE69G_Luqxj8Y/edit?tab=t.0#heading=h.cxxkes25b26"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 font-semibold hover:border-purple-300 dark:hover:border-purple-500/50 hover:bg-purple-50 dark:hover:bg-purple-500/10 transition-all"
              >
                <FiDownload size={17} />
                Download CV
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-8">
              {[
                { value: 10, suffix: '+', label: 'Years Experience' },
                { value: 25, suffix: '+', label: 'Projects Completed' },
                { value: 2, suffix: '', label: 'Publications' },
              ].map(stat => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-4xl font-extrabold bg-gradient-to-r from-purple-700 to-purple-400 bg-clip-text text-transparent">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Profile photo with orbital rings ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' as const }}
            className="relative flex-shrink-0 flex items-center justify-center w-full lg:w-auto"
            style={{ minWidth: 380, minHeight: 480 }}
          >
            {/* ── Orbital SVG rings ── */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg
                width="420" height="420"
                viewBox="0 0 420 420"
                className="absolute"
                style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
              >
                {/* Orbit 1 — outer tilted ellipse */}
                <ellipse
                  cx="210" cy="210" rx="190" ry="80"
                  fill="none"
                  stroke="url(#orbit1grad)"
                  strokeWidth="1"
                  strokeDasharray="6 5"
                  opacity="0.5"
                  transform="rotate(-20 210 210)"
                />
                {/* Orbit 2 — mid ellipse */}
                <ellipse
                  cx="210" cy="210" rx="150" ry="60"
                  fill="none"
                  stroke="url(#orbit2grad)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                  opacity="0.45"
                  transform="rotate(15 210 210)"
                />
                {/* Orbit 3 — inner ring */}
                <circle
                  cx="210" cy="210" r="110"
                  fill="none"
                  stroke="url(#orbit3grad)"
                  strokeWidth="1"
                  strokeDasharray="3 8"
                  opacity="0.35"
                />
                <defs>
                  <linearGradient id="orbit1grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
                    <stop offset="40%" stopColor="#a855f7" stopOpacity="1" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="orbit2grad" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.1" />
                  </linearGradient>
                  <linearGradient id="orbit3grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Spinning dot on orbit 1 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute"
                style={{ width: 380, height: 160, top: '50%', left: '50%', marginTop: -80, marginLeft: -190, transform: 'rotate(-20deg)' }}
              >
                <div
                  className="absolute w-3 h-3 rounded-full bg-purple-500 shadow-lg shadow-purple-500/60"
                  style={{ top: '50%', right: -6, marginTop: -6 }}
                />
              </motion.div>

              {/* Spinning dot on orbit 2 (opposite direction) */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute"
                style={{ width: 300, height: 120, top: '50%', left: '50%', marginTop: -60, marginLeft: -150, transform: 'rotate(15deg)' }}
              >
                <div
                  className="absolute w-2 h-2 rounded-full bg-purple-400 shadow shadow-purple-400/50"
                  style={{ top: -4, left: '50%', marginLeft: -4 }}
                />
              </motion.div>

              {/* Spinning dot on orbit 3 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute"
                style={{ width: 220, height: 220, top: '50%', left: '50%', marginTop: -110, marginLeft: -110 }}
              >
                <div
                  className="absolute w-2 h-2 rounded-full bg-purple-300 shadow shadow-purple-300/40"
                  style={{ top: -4, left: '50%', marginLeft: -4 }}
                />
              </motion.div>
            </div>

            {/* Soft glow */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-48 h-16 bg-purple-500/25 dark:bg-purple-500/30 blur-2xl rounded-full" />

            {/* Photo — floats gently */}
            <motion.img
              src="/images/alhasan-nobg.png"
              alt="Alhasan Abo Obaid"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-72 sm:w-80 lg:w-[360px] object-contain drop-shadow-2xl select-none"
              draggable={false}
            />

            {/* Floating badge — years */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0, duration: 0.4, ease: 'easeOut' as const }}
              whileHover={{ scale: 1.05 }}
              className="absolute bottom-10 left-0 z-20 bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-2xl px-4 py-2.5 shadow-xl shadow-purple-500/10"
            >
              <p className="text-2xl font-extrabold bg-gradient-to-r from-purple-700 to-purple-400 bg-clip-text text-transparent leading-none">10+</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">Years Exp.</p>
            </motion.div>

            {/* Floating badge — projects */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.4, ease: 'easeOut' as const }}
              whileHover={{ scale: 1.05 }}
              className="absolute top-10 right-0 z-20 bg-white dark:bg-dark-card border border-gray-100 dark:border-dark-border rounded-2xl px-4 py-2.5 shadow-xl shadow-purple-500/10"
            >
              <p className="text-2xl font-extrabold bg-gradient-to-r from-purple-700 to-purple-400 bg-clip-text text-transparent leading-none">25+</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">Projects</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 dark:text-gray-600"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-0.5 h-5 bg-gradient-to-b from-purple-500 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  )
}
