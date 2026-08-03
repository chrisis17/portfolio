import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiCpu, FiServer, FiMonitor, FiSettings } from 'react-icons/fi'

const categories = [
  {
    icon: FiCpu,
    title: 'Inteligencia Artificial',
    color: '#7c3aed',
    skills: [
      { name: 'Automatización (integración IAs)', level: 60 },
      { name: 'Modelos LLMs (claude code & open code)', level: 60 },
      { name: 'Machine Learning', level: 30 },
      { name: 'Deep Learning', level: 15 },
      { name: 'Computer Vision', level: 15 },
    ],
  },
  {
    icon: FiServer,
    title: 'Backend',
    color: '#0891b2',
    skills: [
      { name: 'Python', level: 70 },
      { name: 'Flask', level: 50 },
      { name: 'FastAPI', level: 40 },
      { name: 'Django', level: 40 },
      { name: 'REST API', level: 60 },
      { name: 'PostgreSQL', level: 50 },
      { name: 'Oracle', level: 30 },
    ],
  },
  {
    icon: FiMonitor,
    title: 'Frontend',
    color: '#06b6d4',
    skills: [
      { name: 'HTML5', level: 60 },
      { name: 'CSS3', level: 45 },
      { name: 'JavaScript', level: 60 },
      { name: 'React', level: 40 },
      { name: 'Typescript', level: 30 },
      { name: 'Tailwind CSS', level: 30 },
    ],
  },
  {
    icon: FiSettings,
    title: 'Despliegue & DevOps',
    color: '#a78bfa',
    skills: [
      { name: 'Git & GitHub', level: 60 },
      { name: 'Linux', level: 50 },
      { name: 'Docker', level: 40 },
      { name: 'Vercel', level: 30 },
      { name: 'Cloudflare', level: 30 },
      { name: 'aws', level: 25 },
    ],
  },
]

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-[#c4cfe8] font-medium">{name}</span>
        <span className="text-[#8892b0] font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 0.9, delay, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(to right, ${color}cc, ${color})` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="habilidades" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#7c3aed] rounded-full opacity-[0.04] blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-[#06b6d4] text-sm tracking-widest">// habilidades</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            Stack <span className="gradient-text">Tecnológico</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, catIdx) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIdx * 0.12 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6 relative overflow-hidden"
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: `linear-gradient(to right, ${cat.color}, transparent)` }}
                />

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${cat.color}18` }}
                >
                  <Icon size={20} style={{ color: cat.color }} />
                </div>

                <h3 className="font-bold text-white mb-5 text-sm">{cat.title}</h3>

                {/* Skill bars */}
                {cat.skills.map((skill, sIdx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    delay={catIdx * 0.1 + sIdx * 0.07}
                  />
                ))}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
