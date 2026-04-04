import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin } from 'react-icons/fi'

const TYPED_WORDS = [
  'Inteligencia Artificial',
  'Automatización',
  'Fullstack Dev',
  'Backend Dev',
  'Machine Learning',
]

function useTyped(words, speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const delay = deleting ? speed / 2 : speed

    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, charIdx + 1))
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause)
        } else {
          setCharIdx(c => c + 1)
        }
      } else {
        setDisplayed(current.slice(0, charIdx - 1))
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setCharIdx(0)
          setWordIdx(i => (i + 1) % words.length)
        } else {
          setCharIdx(c => c - 1)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return displayed
}

function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.r = Math.random() * 1.5 + 0.5
        this.alpha = Math.random() * 0.5 + 0.2
        this.color = Math.random() > 0.5 ? '124,58,237' : '6,182,212'
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color},${this.alpha})`
        ctx.fill()
      }
    }

    const init = () => {
      resize()
      particles = Array.from({ length: 90 }, () => new Particle())
    }

    const connect = (a, b) => {
      const dx = a.x - b.x
      const dy = a.y - b.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 140) {
        const alpha = (1 - dist / 140) * 0.15
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = `rgba(124,58,237,${alpha})`
        ctx.lineWidth = 0.6
        ctx.stroke()
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      for (let i = 0; i < particles.length; i++)
        for (let j = i + 1; j < particles.length; j++)
          connect(particles[i], particles[j])
      animId = requestAnimationFrame(animate)
    }

    init()
    animate()
    window.addEventListener('resize', () => { init(); })

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', init)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.7 }}
    />
  )
}

const stats = [
  { value: 2, suffix: '+', label: 'Años de Exp.' },
  { value: 15, suffix: '+', label: 'Proyectos' },
  { value: 3, suffix: '', label: 'Empresas' },
]

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = Math.ceil(target / 40)
        const timer = setInterval(() => {
          start += step
          if (start >= target) { setCount(target); clearInterval(timer) }
          else setCount(start)
        }, 40)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref} className="text-4xl font-extrabold gradient-text">{count}{suffix}</span>
}

export default function Hero() {
  const typed = useTyped(TYPED_WORDS)

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-bg-primary">
      <ParticleCanvas />

      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7c3aed] rounded-full opacity-5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#06b6d4] rounded-full opacity-5 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 py-24 pt-32">
        <div className="max-w-3xl">
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-mono text-[#06b6d4] text-base mb-4 tracking-wider"
          >
            👋 Hola, soy
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-6xl md:text-7xl lg:text-8xl font-black leading-none mb-4"
          >
            Christian{' '}
            <span className="gradient-text">Rojas</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-2xl md:text-3xl font-semibold text-[#8892b0] mb-6 h-10 flex items-center gap-2"
          >
            <span>Especialista en</span>
            <span className="gradient-text min-w-0">{typed}</span>
            <span className="animate-blink text-[#7c3aed] font-thin">|</span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="text-[#8892b0] text-lg leading-relaxed mb-10 max-w-xl"
          >
            Profesional en Ciencias de la Computación con{' '}
            <span className="text-white font-medium">2 años de experiencia</span>{' '}
            construyendo soluciones robustas y escalables. Me apasiona la IA,
            la automatización y el desarrollo web moderno.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-wrap items-center gap-4 mb-14"
          >
            <a
              href="#proyectos"
              onClick={e => { e.preventDefault(); document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gradient-bg text-white font-semibold text-sm hover:opacity-90 hover:scale-105 transition-all duration-200 glow-violet"
            >
              Ver Proyectos
            </a>
            <a
              href="#contacto"
              onClick={e => { e.preventDefault(); document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass-card text-white font-semibold text-sm hover:border-[rgba(124,58,237,0.4)] hover:scale-105 transition-all duration-200"
            >
              Contactar
            </a>

            {/* Social icons */}
            <div className="flex items-center gap-3 ml-1">
              <a href="https://github.com/chrisis17" target="_blank" rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg glass-card text-[#8892b0] hover:text-white hover:border-[rgba(124,58,237,0.4)] transition-all">
                <FiGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/christian-rojas-rojas/" target="_blank" rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg glass-card text-[#8892b0] hover:text-white hover:border-[rgba(124,58,237,0.4)] transition-all">
                <FiLinkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.95 }}
            className="flex flex-wrap gap-8"
          >
            {stats.map(({ value, suffix, label }) => (
              <div key={label} className="flex flex-col">
                <Counter target={value} suffix={suffix} />
                <span className="text-[#8892b0] text-sm mt-1">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8892b0] text-xs"
      >
        <span className="font-mono tracking-wider">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <FiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
