import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import {
  HiOutlineChip, HiOutlineShieldCheck, HiOutlineChartBar,
  HiOutlineDesktopComputer, HiOutlineCog, HiOutlineGlobeAlt
} from 'react-icons/hi'

const projects = [
  {
    id: 1,
    title: 'Sistema de Automatización con IA',
    desc: 'Plataforma fullstack para la automatización de procesos empresariales mediante modelos de inteligencia artificial. Reducción del 60% en tiempo de procesamiento.',
    tags: ['Next.js', 'Python', 'MariaDB', 'ML'],
    category: 'ia',
    icon: HiOutlineChip,
    color: '#7c3aed',
    github: '#',
    live: '#',
  },
  {
    id: 2,
    title: 'API de Seguridad Informática',
    desc: 'Backend robusto para gestión de incidencias de seguridad con autenticación JWT avanzada, control de accesos por roles y auditoría completa de eventos.',
    tags: ['Django', 'PostgreSQL', 'REST API', 'JWT'],
    category: 'backend',
    icon: HiOutlineShieldCheck,
    color: '#0891b2',
    github: '#',
    live: '#',
  },
  {
    id: 3,
    title: 'Dashboard Analítico',
    desc: 'Aplicación web para visualización y análisis de datos empresariales en tiempo real, con integración de múltiples fuentes y exportación de reportes.',
    tags: ['React', 'Python', 'Oracle', 'Charts'],
    category: 'fullstack',
    icon: HiOutlineChartBar,
    color: '#06b6d4',
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'E-Commerce Fullstack',
    desc: 'Tienda online completa con pasarela de pagos, gestión de inventario, panel de administración y sistema de notificaciones en tiempo real.',
    tags: ['React', 'Django', 'PostgreSQL', 'Stripe'],
    category: 'fullstack',
    icon: HiOutlineDesktopComputer,
    color: '#a78bfa',
    github: '#',
    live: '#',
  },
  {
    id: 5,
    title: 'Procesador de Datos ML',
    desc: 'Pipeline de procesamiento de datos con modelos de Machine Learning para clasificación y predicción, integrado con API REST para consumo en tiempo real.',
    tags: ['Python', 'Scikit-learn', 'FastAPI', 'SQLite'],
    category: 'ia',
    icon: HiOutlineCog,
    color: '#7c3aed',
    github: '#',
    live: '#',
  },
  {
    id: 6,
    title: 'Landing Page Corporativa',
    desc: 'Sitio web corporativo con animaciones avanzadas, optimización SEO, modo oscuro/claro, soporte multilenguaje y rendimiento de 99/100 en Lighthouse.',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    category: 'frontend',
    icon: HiOutlineGlobeAlt,
    color: '#06b6d4',
    github: '#',
    live: '#',
  },
]

const filters = [
  { label: 'Todos', value: 'all' },
  { label: 'IA & ML', value: 'ia' },
  { label: 'Fullstack', value: 'fullstack' },
  { label: 'Backend', value: 'backend' },
  { label: 'Frontend', value: 'frontend' },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <section id="proyectos" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-[#7c3aed] rounded-full opacity-[0.04] blur-3xl pointer-events-none -translate-x-1/2" />

      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="font-mono text-[#06b6d4] text-sm tracking-widest">// proyectos</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            Proyectos <span className="gradient-text">Destacados</span>
          </h2>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filters.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActiveFilter(value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === value
                  ? 'gradient-bg text-white shadow-lg shadow-[rgba(124,58,237,0.3)]'
                  : 'glass-card text-[#8892b0] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const Icon = project.icon
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-2xl overflow-hidden group relative"
                >
                  {/* Top accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: `linear-gradient(to right, ${project.color}, transparent)` }}
                  />

                  {/* Icon area */}
                  <div
                    className="h-36 flex items-center justify-center relative overflow-hidden"
                    style={{ background: `${project.color}0a` }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                      style={{ background: project.color }}
                    />
                    <Icon
                      size={56}
                      style={{ color: project.color, opacity: 0.7 }}
                    />

                    {/* Overlay links */}
                    <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[rgba(5,5,15,0.7)]">
                      <a
                        href={project.github}
                        className="w-10 h-10 flex items-center justify-center rounded-full glass text-white hover:scale-110 transition-transform"
                        onClick={e => e.stopPropagation()}
                      >
                        <FiGithub size={18} />
                      </a>
                      <a
                        href={project.live}
                        className="w-10 h-10 flex items-center justify-center rounded-full glass text-white hover:scale-110 transition-transform"
                        onClick={e => e.stopPropagation()}
                      >
                        <FiExternalLink size={18} />
                      </a>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-white mb-2 text-sm leading-snug">{project.title}</h3>
                    <p className="text-[#8892b0] text-xs leading-relaxed mb-4">{project.desc}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map(tag => (
                        <span key={tag} className="tag text-[10px] py-0.5">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
