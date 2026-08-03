import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import {
  HiOutlineChip, HiOutlineShieldCheck, HiOutlineChartBar,
  HiOutlineDesktopComputer, HiOutlineCog, HiOutlineGlobeAlt
} from 'react-icons/hi'
import { FaRobot, FaUserSecret } from 'react-icons/fa'

const projects = [
  {
    id: 1,
    title: 'PREDIQ',
    desc: 'Plataforma de predicción de eventos en Perú, se realizó todo el trabajo base hasta tenerlo en producción',
    tags: ['Python', 'Claude Code', 'FastAPI', 'Typescript', 'PostreSQL', 'Cloudflare', 'Tailscale', 'Git'],
    category: 'ia',
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.prediq.pe%2F?w=1200',
    icon: HiOutlineChip,
    color: '#7c3aed',
    github: '#',
    live: 'https://www.prediq.pe/',
  },
  {
    id: 2,
    title: 'Cuantos Van',
    desc: 'Plataforma de juego escalable a plataforma de apuestas, usando cámaras de vigilancia reales públicas',
    tags: ['Python', 'Open Code - Deepseek', 'Flask', 'PostgreSQL', 'Vercel', 'Git'],
    category: 'backend',
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.cuantosvan.com%2F?w=1200',
    icon: HiOutlineShieldCheck,
    color: '#0891b2',
    github: '#',
    live: 'https://www.cuantosvan.com/',
  },
  {
    id: 3,
    title: 'Hotel el Dorado',
    desc: 'Página web estática totalmente responsive para un hotel, escalable a la conexión con su sistema interno de reservas de habitación que también fue realizado para este proyecto.',
    tags: ['Python', 'React', 'PostgreSQL'],
    category: 'fullstack',
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwww.hoteleldorado.pe%2F?w=1200',
    icon: HiOutlineChartBar,
    color: '#06b6d4',
    github: '#',
    live: 'https://www.hoteleldorado.pe/',
  },
  {
    id: 4,
    title: 'Bot de matizado',
    desc: 'Proyecto privado - Bot que encontraba los colorantes y porcentajes para obtener un color especìfico, este proyecto redujo el tiempo de un prooceso de matizaciòn de 5 minutos a 10 segundos, esto redujo horas de trabajo al dìa a cada matizador, haciéndolos más eficientes.',
    tags: ['Python', 'Flask', 'MariaDb', 'Oracle', 'REST API', 'DeepSeek LLM'],
    category: 'fullstack',
    image: null,
    icon: FaRobot,
    color: '#a78bfa',
    github: '#',
    live: '#',
  },
  {
    id: 5,
    title: 'Nettabot',
    desc: 'Proyecto privado - Chatbot analista de datos que mediante la big data completa de la empresa responde consultas a profesionales, este chatbot es usado para generar reportes y consultas para jefes, ingenieros y programadores.',
    tags: ['Python', 'Fastapi', 'Oracle', 'REST API', 'Gemini LLM'],
    category: 'ia',
    image: null,
    icon: FaRobot,
    color: '#7c3aed',
    github: '#',
    live: '#',
  },
  {
    id: 6,
    title: 'Imágenes adversariales',
    desc: 'Tesis de bachiller, usando modelos de ML y DL se construyeron modelos adversariales que como objetivo logrado fue crear unos lentes especiales, los cuales engañaban a los modelos de reconocimiento facial para pasar por otra persona objetivo.',
    tags: ['Python', 'Maching Learning','Deep Learning', 'Computer Vision'],
    category: 'frontend',
    image: null,
    icon: FaUserSecret,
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

                  {/* Icon / Image area */}
                  <div className="h-36 flex items-center justify-center relative overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <div
                          className="absolute inset-0 transition-opacity duration-300"
                          style={{ background: `${project.color}0a` }}
                        />
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                          style={{ background: project.color }}
                        />
                        <Icon
                          size={56}
                          style={{ color: project.color, opacity: 0.7 }}
                        />
                      </>
                    )}

                    {/* Overlay links */}
                    {project.live !== '#' && (
                      <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-[rgba(5,5,15,0.7)]">
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-full glass text-white hover:scale-110 transition-transform"
                          onClick={e => e.stopPropagation()}
                        >
                          <FiExternalLink size={18} />
                        </a>
                      </div>
                    )}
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
